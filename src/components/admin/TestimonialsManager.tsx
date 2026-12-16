"use client";

import {
  CheckCircle2,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Quote,
  RefreshCw,
  Star,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { TestimonialItem } from "@/data/testimonials";

interface DraftState {
  quote: string;
  author: string;
  rating: number;
  source: "studio" | "google";
  city: string;
  googleReviewUrl: string;
  published: boolean;
  order: number;
}

const emptyDraft: DraftState = {
  quote: "",
  author: "",
  rating: 5,
  source: "google",
  city: "",
  googleReviewUrl: "",
  published: true,
  order: 0,
};

export function TestimonialsManager() {
  const [items, setItems] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [syncingGoogle, setSyncingGoogle] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState<DraftState>(emptyDraft);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch("/api/testimonials?scope=admin");
        const data = (await res.json()) as {
          testimonials?: TestimonialItem[];
          error?: string;
        };
        if (!active) return;
        if (!res.ok) {
          setError(data.error || "Failed to load testimonials.");
          return;
        }
        setItems(data.testimonials ?? []);
      } catch {
        if (active) {
          setError("Network error while loading testimonials.");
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
    setEditingId(null);
    setDraft({ ...emptyDraft, order: items.length });
    setShowForm(true);
  };

  const startEdit = (item: TestimonialItem) => {
    if (!item.id) return;
    setEditingId(item.id);
    setDraft({
      quote: item.quote,
      author: item.author,
      rating: item.rating ?? 5,
      source: item.source === "google" ? "google" : "studio",
      city: item.city || "",
      googleReviewUrl: item.googleReviewUrl || "",
      published: item.published !== false,
      order: item.order ?? 0,
    });
    setShowForm(true);
  };

  const handleSyncGoogle = async () => {
    setError(null);
    setSyncingGoogle(true);
    try {
      const res = await fetch("/api/testimonials/google-sync", {
        method: "POST",
      });
      const data = (await res.json()) as {
        testimonials?: TestimonialItem[];
        message?: string;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Unable to sync Google reviews.");
        return;
      }
      if (data.testimonials?.length) {
        setItems((prev) => [...data.testimonials!, ...prev]);
      }
      notify(data.message || "Google reviews synced.");
    } catch {
      setError("Network error while syncing Google reviews.");
    } finally {
      setSyncingGoogle(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!draft.quote.trim() || !draft.author.trim()) {
      setError("Client quote and author name are required.");
      return;
    }

    setSaving(true);
    try {
      const url = editingId
        ? `/api/testimonials/${editingId}`
        : "/api/testimonials";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      const data = (await res.json()) as {
        testimonial?: TestimonialItem;
        error?: string;
      };
      if (!res.ok || !data.testimonial) {
        setError(data.error || "Failed to save testimonial.");
        return;
      }

      if (editingId) {
        setItems((prev) =>
          prev.map((it) => (it.id === editingId ? data.testimonial! : it))
        );
        notify("Testimonial updated & published to homepage/about.");
      } else {
        setItems((prev) => [...prev, data.testimonial!]);
        notify("New testimonial added to MongoDB.");
      }
      setShowForm(false);
      setEditingId(null);
    } catch {
      setError("Network error while saving testimonial.");
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (item: TestimonialItem) => {
    if (!item.id) return;
    try {
      const res = await fetch(`/api/testimonials/${item.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: item.published === false }),
      });
      const data = (await res.json()) as {
        testimonial?: TestimonialItem;
        error?: string;
      };
      if (!res.ok || !data.testimonial) {
        setError(data.error || "Failed to toggle visibility.");
        return;
      }
      setItems((prev) =>
        prev.map((it) => (it.id === item.id ? data.testimonial! : it))
      );
      notify(
        data.testimonial.published
          ? "Testimonial visible on site."
          : "Testimonial hidden from site."
      );
    } catch {
      setError("Network error while updating testimonial.");
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    try {
      const res = await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
      if (!res.ok) {
        setError("Failed to delete testimonial.");
        return;
      }
      setItems((prev) => prev.filter((it) => it.id !== id));
      notify("Testimonial deleted.");
    } catch {
      setError("Network error while deleting testimonial.");
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="subtitle">Client Social Proof</div>
          <h1 className="text-[36px] md:text-[52px] leading-[1] mb-2">
            Testimonials CMS
          </h1>
          <p className="mb-0">
            Manage client reviews shown live on your Homepage and About page.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 self-start">
          <button
            type="button"
            disabled={syncingGoogle}
            onClick={() => void handleSyncGoogle()}
            className="inline-flex items-center gap-2 px-4 py-3 bg-[var(--bg-dark-1)] text-white text-[12px] uppercase tracking-wider font-semibold hover:bg-[var(--primary-color)] transition-colors border-0 cursor-pointer disabled:opacity-60"
          >
            <RefreshCw
              className={`h-4 w-4 ${syncingGoogle ? "animate-spin" : ""}`}
            />
            <span>
              {syncingGoogle ? "Syncing Google..." : "Sync Google Reviews"}
            </span>
          </button>

          <button
            type="button"
            onClick={startCreate}
            className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--primary-color)] text-white text-[12px] uppercase tracking-wider font-semibold hover:bg-[var(--bg-dark-1)] transition-colors border-0 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add Testimonial</span>
          </button>
        </div>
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

      {showForm && (
        <form
          onSubmit={handleSave}
          className="bg-[var(--bg-light)] border border-black/15 p-6 space-y-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="mb-0 text-[20px]">
              {editingId ? "Edit Testimonial" : "New Client Testimonial"}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-[12px] uppercase tracking-wider text-black/60 hover:text-black bg-transparent border-0 cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] uppercase tracking-wider font-semibold mb-1.5">
                Client Name &amp; City *
              </label>
              <input
                type="text"
                value={draft.author}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, author: e.target.value }))
                }
                placeholder="e.g. Aarav M., Mumbai"
                className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-[14px] outline-none focus:border-[var(--primary-color)]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[12px] uppercase tracking-wider font-semibold mb-1.5">
                  Star Rating
                </label>
                <select
                  value={draft.rating}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, rating: Number(e.target.value) }))
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-[14px]"
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} Stars
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[12px] uppercase tracking-wider font-semibold mb-1.5">
                  Display Order
                </label>
                <input
                  type="number"
                  value={draft.order}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, order: Number(e.target.value) }))
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-[14px]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-[12px] uppercase tracking-wider font-semibold mb-1.5">
                Review Source
              </label>
              <select
                value={draft.source}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    source: e.target.value as "studio" | "google",
                  }))
                }
                className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-[14px]"
              >
                <option value="google">Verified Google Review</option>
                <option value="studio">Studio Client Review</option>
              </select>
            </div>

            <div>
              <label className="block text-[12px] uppercase tracking-wider font-semibold mb-1.5">
                City / Locality (SEO)
              </label>
              <input
                type="text"
                value={draft.city}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, city: e.target.value }))
                }
                placeholder="e.g. Thane West / Bhiwandi"
                className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-[14px] outline-none focus:border-[var(--primary-color)]"
              />
            </div>

            <div>
              <label className="block text-[12px] uppercase tracking-wider font-semibold mb-1.5">
                Google Review URL (Optional)
              </label>
              <input
                type="url"
                value={draft.googleReviewUrl}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    googleReviewUrl: e.target.value,
                  }))
                }
                placeholder="https://maps.google.com/..."
                className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-[14px] outline-none focus:border-[var(--primary-color)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[12px] uppercase tracking-wider font-semibold mb-1.5">
              Client Quote *
            </label>
            <textarea
              rows={3}
              value={draft.quote}
              onChange={(e) =>
                setDraft((d) => ({ ...d, quote: e.target.value }))
              }
              placeholder="Write what the client loved about the design & execution..."
              className="w-full px-3.5 py-2.5 bg-white border border-black/15 text-[14px] outline-none focus:border-[var(--primary-color)]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <label className="inline-flex items-center gap-2 text-[13px] cursor-pointer">
              <input
                type="checkbox"
                checked={draft.published}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, published: e.target.checked }))
                }
              />
              <span>Publish immediately on Homepage &amp; About page</span>
            </label>

            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-[var(--bg-dark-1)] hover:bg-[var(--primary-color)] text-white text-[12px] uppercase tracking-wider font-semibold border-0 cursor-pointer disabled:opacity-60"
            >
              {saving
                ? "Saving..."
                : editingId
                ? "Save Changes"
                : "Create Testimonial"}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="bg-[var(--bg-light)] border border-black/10 p-10 text-center">
          Loading testimonials from MongoDB...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((item) => {
            const stars = Math.min(5, Math.max(1, item.rating ?? 5));
            const isPub = item.published !== false;
            return (
              <div
                key={item.id || item.author}
                className="bg-[var(--bg-light)] border border-black/10 p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1 text-[var(--primary-color)]">
                      {Array.from({ length: stars }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      {item.source === "google" && (
                        <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold bg-emerald-950/10 text-emerald-800 border border-emerald-700/20">
                          Google
                        </span>
                      )}
                      <span
                        className={`px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold ${
                          isPub
                            ? "bg-[var(--bg-dark-1)] text-white"
                            : "bg-black/10 text-black/60"
                        }`}
                      >
                        {isPub ? "Published" : "Hidden"}
                      </span>
                    </div>
                  </div>

                  <p className="text-[15px] leading-relaxed mb-3 flex items-start gap-2">
                    <Quote className="h-4 w-4 text-[var(--primary-color)] shrink-0 mt-1" />
                    <span>{item.quote}</span>
                  </p>
                  <div className="text-[13px] font-semibold text-[var(--heading-font-color)]">
                    — {item.author}
                    {item.city ? ` · ${item.city}` : ""}
                  </div>
                </div>

                <div className="pt-3 border-t border-black/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => void handleTogglePublished(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-black/10 text-[11px] uppercase tracking-wider cursor-pointer hover:border-[var(--primary-color)]"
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
                      onClick={() => startEdit(item)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-[var(--bg-dark-1)] text-white text-[11px] uppercase tracking-wider border-0 cursor-pointer hover:bg-[var(--primary-color)]"
                    >
                      <Pencil className="h-3 w-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDelete(item.id)}
                      aria-label={`Delete ${item.author}`}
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
