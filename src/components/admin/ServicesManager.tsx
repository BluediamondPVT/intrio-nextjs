"use client";

import {
  CheckCircle2,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ImageField } from "@/components/admin/ImageField";
import type { ServiceItem, ServiceSolution } from "@/data/services";
import { slugifyProjectTitle } from "@/lib/slug";

function buildEmptyService(order: number): ServiceItem {
  return {
    slug: "",
    title: "",
    image: "/images/services/1.webp",
    landscapeImage: "/images/services-landscape/1.webp",
    shortDesc: "",
    bannerDesc: "",
    whatWeDoHeading: "",
    whatWeDoBody: "",
    highlights: ["Custom space zoning", "Material specification"],
    solutions: [
      { num: "01", title: "Discovery Brief", desc: "Understanding requirements and lifestyle." },
      { num: "02", title: "Design Concept", desc: "Mood boards, palettes, and 3D layout." },
    ],
    whyChooseUs: ["Dedicated senior design lead", "Transparent turnkey pricing"],
    showcaseImage: "/images/misc/l2.webp",
    metaTitle: "",
    metaDescription: "",
    published: true,
    order,
  };
}

export function ServicesManager() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [mode, setMode] = useState<"list" | "create" | "edit">("list");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ServiceItem>(() => buildEmptyService(0));
  const [highlightsText, setHighlightsText] = useState("");
  const [whyText, setWhyText] = useState("");

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch("/api/services?scope=admin");
        const data = (await res.json()) as {
          services?: ServiceItem[];
          error?: string;
        };
        if (!active) return;
        if (!res.ok) {
          setError(data.error || "Failed to load services.");
          return;
        }
        setServices(data.services ?? []);
      } catch {
        if (active) {
          setError("Network error while loading services.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, []);

  const startCreate = () => {
    const empty = buildEmptyService(services.length);
    setEditingId(null);
    setForm(empty);
    setHighlightsText(empty.highlights.join("\n"));
    setWhyText(empty.whyChooseUs.join("\n"));
    setMode("create");
    setError(null);
  };

  const startEdit = (item: ServiceItem) => {
    setEditingId(item.id || null);
    setForm({ ...item });
    setHighlightsText(item.highlights.join("\n"));
    setWhyText(item.whyChooseUs.join("\n"));
    setMode("edit");
    setError(null);
  };

  const updateSolution = (
    idx: number,
    patch: Partial<ServiceSolution>
  ) => {
    setForm((prev) => ({
      ...prev,
      solutions: prev.solutions.map((sol, i) =>
        i === idx ? { ...sol, ...patch } : sol
      ),
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const slug = slugifyProjectTitle(form.slug || form.title);
    if (!form.title.trim() || !slug) {
      setError("Service title and valid URL slug are required.");
      return;
    }

    const payload = {
      ...form,
      slug,
      highlights: highlightsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      whyChooseUs: whyText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    setSaving(true);
    try {
      const isEdit = mode === "edit" && editingId;
      const res = await fetch(
        isEdit ? `/api/services/${editingId}` : "/api/services",
        {
          method: isEdit ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = (await res.json()) as {
        service?: ServiceItem;
        error?: string;
      };
      if (!res.ok || !data.service) {
        setError(data.error || "Failed to save service.");
        return;
      }

      if (isEdit) {
        setServices((prev) =>
          prev.map((s) => (s.id === editingId ? data.service! : s))
        );
        notify(`Saved "${data.service.title}" & revalidated live service page.`);
      } else {
        setServices((prev) => [...prev, data.service!]);
        notify(`Published "${data.service.title}" to /services/${data.service.slug}.`);
      }
      setMode("list");
    } catch {
      setError("Network error while saving service.");
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (item: ServiceItem) => {
    if (!item.id) return;
    try {
      const res = await fetch(`/api/services/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: item.published === false }),
      });
      const data = (await res.json()) as {
        service?: ServiceItem;
        error?: string;
      };
      if (!res.ok || !data.service) {
        setError(data.error || "Failed to toggle service visibility.");
        return;
      }
      setServices((prev) =>
        prev.map((s) => (s.id === item.id ? data.service! : s))
      );
      notify(
        data.service.published ? "Service published live." : "Service hidden."
      );
    } catch {
      setError("Network error while updating service.");
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    try {
      const res = await fetch(`/api/services/${id}`, { method: "DELETE" });
      if (!res.ok) {
        setError("Failed to delete service.");
        return;
      }
      setServices((prev) => prev.filter((s) => s.id !== id));
      notify("Service deleted from MongoDB.");
    } catch {
      setError("Network error while deleting service.");
    }
  };

  if (mode !== "list") {
    return (
      <form onSubmit={handleSave} className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="subtitle">Service Studio</div>
            <h1 className="text-[34px] md:text-[46px] leading-[1.05] mb-1">
              {mode === "edit" ? `Edit: ${form.title}` : "Add New Service"}
            </h1>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMode("list")}
              className="px-4 py-2.5 bg-black/10 text-[var(--heading-font-color)] text-[12px] uppercase tracking-wider border-0 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 bg-[var(--primary-color)] text-white text-[12px] uppercase tracking-wider font-semibold border-0 cursor-pointer disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Service"}
            </button>
          </div>
        </div>

        {error && (
          <div className="px-5 py-3.5 bg-red-950/5 border-l-4 border-red-700 text-red-900 text-[14px]">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-[var(--bg-light)] border border-black/10 p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] uppercase tracking-wider font-semibold mb-1">
                  Service Title *
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => {
                    const nextTitle = e.target.value;
                    setForm((prev) => ({
                      ...prev,
                      title: nextTitle,
                      slug:
                        mode === "create"
                          ? slugifyProjectTitle(nextTitle)
                          : prev.slug,
                    }));
                  }}
                  className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-[14px]"
                />
              </div>

              <div>
                <label className="block text-[12px] uppercase tracking-wider font-semibold mb-1">
                  URL Slug *
                </label>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      slug: slugifyProjectTitle(e.target.value),
                    }))
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-[14px]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] uppercase tracking-wider font-semibold mb-1">
                Short Summary
              </label>
              <input
                type="text"
                value={form.shortDesc}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, shortDesc: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-[14px]"
              />
            </div>

            <div>
              <label className="block text-[12px] uppercase tracking-wider font-semibold mb-1">
                What We Do Heading
              </label>
              <input
                type="text"
                value={form.whatWeDoHeading}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    whatWeDoHeading: e.target.value,
                  }))
                }
                className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-[14px]"
              />
            </div>

            <div>
              <label className="block text-[12px] uppercase tracking-wider font-semibold mb-1">
                Detailed Service Description
              </label>
              <textarea
                rows={4}
                value={form.whatWeDoBody}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, whatWeDoBody: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-[14px]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] uppercase tracking-wider font-semibold mb-1">
                  Highlights (1 per line)
                </label>
                <textarea
                  rows={4}
                  value={highlightsText}
                  onChange={(e) => setHighlightsText(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-[13px]"
                />
              </div>
              <div>
                <label className="block text-[12px] uppercase tracking-wider font-semibold mb-1">
                  Why Choose Us (1 per line)
                </label>
                <textarea
                  rows={4}
                  value={whyText}
                  onChange={(e) => setWhyText(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-[13px]"
                />
              </div>
            </div>

            {/* Solutions Breakdown */}
            <div className="pt-2 border-t border-black/10 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[12px] uppercase tracking-wider font-semibold">
                  Service Solutions ({form.solutions.length})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      solutions: [
                        ...prev.solutions,
                        {
                          num: String(prev.solutions.length + 1).padStart(
                            2,
                            "0"
                          ),
                          title: "New Deliverable",
                          desc: "",
                        },
                      ],
                    }))
                  }
                  className="px-3 py-1 bg-[var(--bg-dark-1)] text-white text-[11px] uppercase tracking-wider border-0 cursor-pointer"
                >
                  + Add Solution
                </button>
              </div>
              {form.solutions.map((sol, idx) => (
                <div
                  key={`${sol.num}-${idx}`}
                  className="grid grid-cols-12 gap-2 items-center bg-white p-2.5 border border-black/10"
                >
                  <input
                    type="text"
                    value={sol.num}
                    onChange={(e) =>
                      updateSolution(idx, { num: e.target.value })
                    }
                    className="col-span-2 px-2 py-1.5 bg-[var(--bg-default)] border border-black/10 text-[12px]"
                  />
                  <input
                    type="text"
                    placeholder="Title"
                    value={sol.title}
                    onChange={(e) =>
                      updateSolution(idx, { title: e.target.value })
                    }
                    className="col-span-4 px-2 py-1.5 bg-[var(--bg-default)] border border-black/10 text-[12px]"
                  />
                  <input
                    type="text"
                    placeholder="Description"
                    value={sol.desc}
                    onChange={(e) =>
                      updateSolution(idx, { desc: e.target.value })
                    }
                    className="col-span-5 px-2 py-1.5 bg-[var(--bg-default)] border border-black/10 text-[12px]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        solutions: prev.solutions.filter((_, i) => i !== idx),
                      }))
                    }
                    className="col-span-1 text-red-700 bg-transparent border-0 cursor-pointer flex justify-center"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[var(--bg-light)] border border-black/10 p-6 space-y-4">
              <ImageField
                label="Service Card Image"
                value={form.image}
                onChange={(url) => setForm((p) => ({ ...p, image: url }))}
              />
              <ImageField
                label="Landscape / OG Banner"
                value={form.landscapeImage}
                onChange={(url) =>
                  setForm((p) => ({ ...p, landscapeImage: url }))
                }
              />
              <ImageField
                label="Showcase Image"
                value={form.showcaseImage}
                onChange={(url) =>
                  setForm((p) => ({ ...p, showcaseImage: url }))
                }
              />
            </div>

            <div className="bg-[var(--bg-light)] border border-black/10 p-6 space-y-3">
              <div className="text-[12px] uppercase tracking-wider font-semibold text-[var(--primary-color)]">
                SEO &amp; Visibility
              </div>
              <input
                type="text"
                placeholder="SEO Meta Title"
                value={form.metaTitle}
                onChange={(e) =>
                  setForm((p) => ({ ...p, metaTitle: e.target.value }))
                }
                className="w-full px-3.5 py-2 bg-white border border-black/15 text-[13px]"
              />
              <textarea
                rows={2}
                placeholder="SEO Meta Description"
                value={form.metaDescription}
                onChange={(e) =>
                  setForm((p) => ({ ...p, metaDescription: e.target.value }))
                }
                className="w-full px-3.5 py-2 bg-white border border-black/15 text-[13px]"
              />
              <div className="flex items-center justify-between pt-2">
                <label className="inline-flex items-center gap-2 text-[13px] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.published !== false}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, published: e.target.checked }))
                    }
                  />
                  <span>Published</span>
                </label>
                <div className="flex items-center gap-2 text-[12px]">
                  <span>Order:</span>
                  <input
                    type="number"
                    value={form.order ?? 0}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        order: Number(e.target.value),
                      }))
                    }
                    className="w-16 px-2 py-1 bg-white border border-black/15"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="subtitle">Service Catalog</div>
          <h1 className="text-[36px] md:text-[52px] leading-[1] mb-2">
            Services CMS ({services.length})
          </h1>
          <p className="mb-0">
            Edit studio service offerings, images, deliverables, and `/services/[slug]` SEO pages.
          </p>
        </div>

        <button
          type="button"
          onClick={startCreate}
          className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--primary-color)] text-white text-[12px] uppercase tracking-wider font-semibold hover:bg-[var(--bg-dark-1)] transition-colors border-0 cursor-pointer self-start"
        >
          <Plus className="h-4 w-4" />
          <span>New Service</span>
        </button>
      </div>

      {toast && (
        <div className="px-5 py-3.5 bg-[var(--bg-dark-1)] text-white flex items-center gap-3 border-l-4 border-[var(--primary-color)]">
          <CheckCircle2 className="h-5 w-5 text-[var(--primary-color)] shrink-0" />
          <span className="text-[14px]">{toast}</span>
        </div>
      )}

      {error && (
        <div className="px-5 py-3.5 bg-red-950/5 border-l-4 border-red-700 text-red-900 text-[14px]">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-[var(--bg-light)] border border-black/10 p-10 text-center">
          Loading services from MongoDB...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc) => {
            const isPub = svc.published !== false;
            return (
              <div
                key={svc.id || svc.slug}
                className="bg-[var(--bg-light)] border border-black/10 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 bg-[var(--bg-dark-1)] overflow-hidden">
                    <Image
                      src={svc.landscapeImage || svc.image}
                      alt={svc.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <span
                      className={`absolute top-3 right-3 px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold ${
                        isPub
                          ? "bg-[var(--bg-dark-1)] text-white"
                          : "bg-black/60 text-white"
                      }`}
                    >
                      {isPub ? "Published" : "Draft"}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="text-[20px] mb-1.5">{svc.title}</h3>
                    <p className="text-[13px] opacity-80 mb-3 line-clamp-2">
                      {svc.shortDesc}
                    </p>
                    <Link
                      href={`/services/${svc.slug}`}
                      target="_blank"
                      className="text-[12px] text-[var(--primary-color)] no-underline hover:underline"
                    >
                      /services/{svc.slug} →
                    </Link>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-black/10 flex items-center justify-between gap-2 bg-white/50">
                  <button
                    type="button"
                    onClick={() => void handleTogglePublished(svc)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-black/10 text-[11px] uppercase tracking-wider cursor-pointer"
                  >
                    {isPub ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        <span>Hide</span>
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        <span>Publish</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(svc)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-[var(--bg-dark-1)] text-white text-[11px] uppercase tracking-wider border-0 cursor-pointer hover:bg-[var(--primary-color)]"
                    >
                      <Pencil className="h-3 w-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete(svc.id)}
                      aria-label={`Delete ${svc.title}`}
                      className="inline-flex items-center px-2.5 py-1.5 bg-red-950/10 text-red-800 hover:bg-red-700 hover:text-white border-0 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
