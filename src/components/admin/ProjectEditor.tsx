"use client";

import { ArrowLeft, ArrowRight, Globe, Plus, Trash2, Upload, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import {
  ImageField,
  STUDIO_PRESET_IMAGES,
  uploadProjectImage,
} from "@/components/admin/ImageField";
import { FxButton } from "@/components/ui/FxButton";
import type { ProjectItem } from "@/data/projects";
import { slugifyProjectTitle } from "@/lib/slug";

interface ProjectEditorProps {
  initialProject?: ProjectItem;
  existingSlugs: { id: string; slug: string }[];
  saving?: boolean;
  serverError?: string | null;
  onSave: (project: ProjectItem) => Promise<void> | void;
  onCancel: () => void;
}

function buildInitialDraft(initialProject?: ProjectItem): ProjectItem {
  if (initialProject) return { ...initialProject };
  return {
    id: "",
    slug: "",
    title: "",
    image: "/images/projects-wide/1.webp",
    heroImage: "/images/slider/1.webp",
    showcaseImage: "/images/misc/s1.webp",
    beforeImage: "",
    introText: "",
    headline: "",
    description: "",
    location: "Thane West, Maharashtra",
    year: String(new Date().getFullYear()),
    client: "",
    budget: "₹5L - ₹12L",
    serviceType: "Residential Interior Design",
    tags: ["Contemporary"],
    gallery: ["/images/misc/l1.webp", "/images/misc/l2.webp", "/images/misc/l3.webp"],
    published: true,
    metaTitle: "",
    metaDescription: "",
    updatedAt: new Date().toISOString(),
  };
}

export function ProjectEditor({
  initialProject,
  existingSlugs,
  saving = false,
  serverError = null,
  onSave,
  onCancel,
}: ProjectEditorProps) {
  const isEditing = Boolean(initialProject);
  const [form, setForm] = useState<ProjectItem>(() => buildInitialDraft(initialProject));
  const [slugTouched, setSlugTouched] = useState(isEditing);
  const [tagInput, setTagInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const galleryFileRef = useRef<HTMLInputElement>(null);

  const updateField = <K extends keyof ProjectItem>(key: K, value: ProjectItem[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleTitleChange = (title: string) => {
    setForm((prev) => ({
      ...prev,
      title,
      slug: slugTouched ? prev.slug : slugifyProjectTitle(title),
    }));
  };

  const handleAddTag = () => {
    const clean = tagInput.trim();
    if (!clean || form.tags.includes(clean)) {
      setTagInput("");
      return;
    }
    updateField("tags", [...form.tags, clean]);
    setTagInput("");
  };

  const handleRemoveTag = (tag: string) => {
    updateField(
      "tags",
      form.tags.filter((t) => t !== tag)
    );
  };

  const handleGalleryUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingGallery(true);
    setError(null);
    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        const url = await uploadProjectImage(file);
        uploaded.push(url);
      }
      updateField("gallery", [...form.gallery, ...uploaded]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to upload gallery photos."
      );
    } finally {
      setUploadingGallery(false);
    }
  };

  const moveGalleryImage = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= form.gallery.length) return;
    const next = [...form.gallery];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    updateField("gallery", next);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanTitle = form.title.trim();
    const cleanSlug = slugifyProjectTitle(form.slug || cleanTitle);

    if (!cleanTitle) {
      setError("Project title is required.");
      return;
    }
    if (!cleanSlug) {
      setError("A valid URL slug is required.");
      return;
    }

    const duplicate = existingSlugs.find(
      (entry) => entry.slug === cleanSlug && entry.id !== form.id
    );
    if (duplicate) {
      setError(`Slug "/projects/${cleanSlug}" already exists. Please choose a unique slug.`);
      return;
    }

    await onSave({
      ...form,
      title: cleanTitle,
      slug: cleanSlug,
      headline: form.headline.trim() || cleanTitle,
      introText:
        form.introText.trim() ||
        "Thoughtfully designed interior blending comfort, spatial flow, and timeless materials.",
      description:
        form.description.trim() ||
        "Every element in this space was curated for balance, functionality, and lasting architectural elegance.",
      client: form.client.trim() || "Private Client",
      metaTitle:
        form.metaTitle.trim() || `${cleanTitle} | Eagle Interior Wala`,
      metaDescription:
        form.metaDescription.trim() ||
        form.introText.trim() ||
        `Explore ${cleanTitle} executed by Eagle Interior Wala in Thane & Bhiwandi.`,
      updatedAt: new Date().toISOString(),
    });
  };

  const labelClass =
    "block text-[12px] uppercase tracking-wider font-semibold text-[var(--heading-font-color)] mb-2";
  const inputClass =
    "w-full px-3.5 py-2.5 bg-white border border-black/15 text-[var(--heading-font-color)] outline-none focus:border-[var(--primary-color)] transition-colors";

  const previewSlug = form.slug || slugifyProjectTitle(form.title) || "your-project-slug";
  const activeError = error || serverError;

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/10">
        <div>
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-2 text-[13px] uppercase tracking-wider text-[var(--primary-color)] hover:underline cursor-pointer bg-transparent border-0 p-0 mb-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </button>
          <h2 className="mb-0">{isEditing ? "Edit Project" : "Create New Project"}</h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2.5 px-4 py-2 bg-[var(--bg-light)] border border-black/15 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => updateField("published", e.target.checked)}
              className="accent-[var(--primary-color)] h-4 w-4"
            />
            <span className="text-[13px] uppercase tracking-wider font-semibold text-[var(--heading-font-color)]">
              {form.published ? "Published Live" : "Save as Draft"}
            </span>
          </label>

          <FxButton label="Cancel" variant="light-trans" onClick={onCancel} />
          <FxButton
            type="submit"
            disabled={saving}
            label={
              saving
                ? "Saving..."
                : isEditing
                ? "Update Project"
                : "Publish Project"
            }
            arrow
          />
        </div>
      </div>

      {activeError && (
        <div className="px-4 py-3 bg-red-950/5 border-l-2 border-red-700 text-red-800 text-[14px]">
          {activeError}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Left Column: Details, Specs, SEO */}
        <div className="xl:col-span-7 space-y-6">
          <div className="bg-[var(--bg-light)] border border-black/10 p-6 sm:p-8 space-y-5">
            <div className="subtitle mb-0">Core Details</div>

            <div>
              <label htmlFor="proj-title" className={labelClass}>
                Project Title *
              </label>
              <input
                id="proj-title"
                type="text"
                value={form.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Japandi Penthouse Living Room"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="proj-slug" className={labelClass}>
                URL Slug (SEO Route) *
              </label>
              <div className="flex items-stretch border border-black/15 bg-white">
                <span className="px-3 py-2.5 bg-[var(--bg-default)] text-[13px] text-[var(--body-font-color)] border-r border-black/10 flex items-center">
                  /projects/
                </span>
                <input
                  id="proj-slug"
                  type="text"
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    updateField("slug", slugifyProjectTitle(e.target.value));
                  }}
                  placeholder="japandi-penthouse-living-room"
                  className="flex-1 px-3 py-2.5 text-[var(--heading-font-color)] outline-none border-0 bg-transparent"
                />
              </div>
            </div>

            <div>
              <label htmlFor="proj-intro" className={labelClass}>
                Hero Intro Summary
              </label>
              <textarea
                id="proj-intro"
                rows={2}
                value={form.introText}
                onChange={(e) => updateField("introText", e.target.value)}
                placeholder="Short architectural statement shown on the full-bleed hero banner..."
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="proj-headline" className={labelClass}>
                Case Study Headline
              </label>
              <input
                id="proj-headline"
                type="text"
                value={form.headline}
                onChange={(e) => updateField("headline", e.target.value)}
                placeholder="Bold summary headline shown in the project details section..."
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="proj-desc" className={labelClass}>
                Full Project Story
              </label>
              <textarea
                id="proj-desc"
                rows={4}
                value={form.description}
                onChange={(e) => updateField("description", e.target.value)}
                placeholder="Describe spatial planning, materials, lighting, and design outcome..."
                className={inputClass}
              />
            </div>

            {/* Tags */}
            <div>
              <label className={labelClass}>Category Tags</label>
              <div className="flex flex-wrap gap-2 mb-3">
                {form.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-[var(--bg-dark-1)] text-white text-[13px]"
                  >
                    <span>{tag}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      aria-label={`Remove ${tag}`}
                      className="text-white/75 hover:text-white cursor-pointer bg-transparent border-0 p-0"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                  placeholder="Add tag (e.g. Luxury, Minimalist)"
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-4 bg-[var(--primary-color)] text-white text-[13px] uppercase tracking-wider font-semibold hover:bg-[var(--bg-dark-1)] transition-colors cursor-pointer border-0 shrink-0 inline-flex items-center gap-1"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add</span>
                </button>
              </div>
            </div>
          </div>

          {/* Project Specifications */}
          <div className="bg-[var(--bg-light)] border border-black/10 p-6 sm:p-8 space-y-5">
            <div className="subtitle mb-0">Project Specifications</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="proj-client" className={labelClass}>
                  Client
                </label>
                <input
                  id="proj-client"
                  type="text"
                  value={form.client}
                  onChange={(e) => updateField("client", e.target.value)}
                  placeholder="e.g. Private Residence"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="proj-location" className={labelClass}>
                  Location
                </label>
                <input
                  id="proj-location"
                  type="text"
                  value={form.location}
                  onChange={(e) => updateField("location", e.target.value)}
                  placeholder="e.g. Manhattan, New York"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="proj-budget" className={labelClass}>
                  Budget Range
                </label>
                <input
                  id="proj-budget"
                  type="text"
                  value={form.budget}
                  onChange={(e) => updateField("budget", e.target.value)}
                  placeholder="e.g. $75K - $100K"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="proj-year" className={labelClass}>
                  Completion Year
                </label>
                <input
                  id="proj-year"
                  type="text"
                  value={form.year}
                  onChange={(e) => updateField("year", e.target.value)}
                  placeholder="2025"
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="proj-service" className={labelClass}>
                  Service Type
                </label>
                <input
                  id="proj-service"
                  type="text"
                  value={form.serviceType}
                  onChange={(e) => updateField("serviceType", e.target.value)}
                  placeholder="Residential Interior Design"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          {/* SEO & Google Preview */}
          <div className="bg-[var(--bg-light)] border border-black/10 p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between">
              <div className="subtitle mb-0">SEO &amp; Search Ranking</div>
              <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--primary-color)]">
                <Globe className="h-3.5 w-3.5" />
                Google Snippet Preview
              </span>
            </div>

            <div>
              <label htmlFor="proj-meta-title" className={labelClass}>
                Meta Title ({(form.metaTitle || form.title).length}/60)
              </label>
              <input
                id="proj-meta-title"
                type="text"
                value={form.metaTitle}
                onChange={(e) => updateField("metaTitle", e.target.value)}
                placeholder={`${form.title || "Project Title"} | Eagle Interior Wala`}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="proj-meta-desc" className={labelClass}>
                Meta Description ({(form.metaDescription || form.introText).length}/160)
              </label>
              <textarea
                id="proj-meta-desc"
                rows={2}
                value={form.metaDescription}
                onChange={(e) => updateField("metaDescription", e.target.value)}
                placeholder="Concise keyword-rich description for Google search results..."
                className={inputClass}
              />
            </div>

            {/* Live Search Preview */}
            <div className="p-4 bg-white border border-black/10">
              <div className="text-[12px] text-[#006621] mb-1 truncate">
                https://eagleinteriorwala.com/projects/{previewSlug}
              </div>
              <div className="text-[18px] text-[#1a0dab] font-medium leading-snug mb-1">
                {form.metaTitle || `${form.title || "Untitled Project"} | Eagle Interior Wala`}
              </div>
              <div className="text-[13px] text-[#545454] leading-relaxed line-clamp-2">
                {form.metaDescription ||
                  form.introText ||
                  "Explore turnkey interiors, wooden flooring & stretch ceilings by Eagle Interior Wala."}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Media Studio + Live Card Preview */}
        <div className="xl:col-span-5 space-y-6">
          <div className="bg-[var(--bg-light)] border border-black/10 p-6 space-y-5">
            <div>
              <div className="subtitle mb-1">Media Studio</div>
              <p className="text-[13px] mb-0">
                Uploaded images optimize to WebP and save to{" "}
                <code>/public/uploads/projects</code> (swaps to Cloudflare R2 later).
              </p>
            </div>

            <ImageField
              label="Listing Card Thumbnail"
              value={form.image}
              onChange={(url) => updateField("image", url)}
            />

            <ImageField
              label="Full-Bleed Hero Banner"
              value={form.heroImage}
              onChange={(url) => updateField("heroImage", url)}
            />

            <ImageField
              label="Detail Showcase Photo"
              value={form.showcaseImage}
              onChange={(url) => updateField("showcaseImage", url)}
            />

            <ImageField
              label="Before Transformation Photo (Optional Slider)"
              value={form.beforeImage || ""}
              onChange={(url) => updateField("beforeImage", url)}
            />

            {/* Multi-Image Gallery */}
            <div className="border border-black/10 bg-[var(--bg-default)]/45 p-4">
              <div className="flex items-center justify-between gap-2 mb-3">
                <label className="text-[12px] uppercase tracking-wider font-semibold text-[var(--heading-font-color)]">
                  Project Gallery ({form.gallery.length})
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const nextPreset =
                        STUDIO_PRESET_IMAGES[form.gallery.length % STUDIO_PRESET_IMAGES.length];
                      updateField("gallery", [...form.gallery, nextPreset]);
                    }}
                    className="text-[11px] uppercase tracking-wider text-[var(--primary-color)] hover:underline cursor-pointer bg-transparent border-0 p-0"
                  >
                    + Sample
                  </button>
                  <button
                    type="button"
                    onClick={() => galleryFileRef.current?.click()}
                    disabled={uploadingGallery}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-[var(--bg-dark-1)] text-white text-[11px] uppercase tracking-wider hover:bg-[var(--primary-color)] transition-colors cursor-pointer border-0"
                  >
                    <Upload className="h-3 w-3" />
                    <span>{uploadingGallery ? "Uploading..." : "Add Photos"}</span>
                  </button>
                  <input
                    ref={galleryFileRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      void handleGalleryUpload(e.target.files);
                      e.target.value = "";
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {form.gallery.map((imgUrl, idx) => (
                  <div
                    key={`${imgUrl}-${idx}`}
                    className="relative group bg-[var(--bg-dark-1)] overflow-hidden"
                  >
                    <Image
                      src={imgUrl}
                      alt={`Gallery ${idx + 1}`}
                      width={300}
                      height={180}
                      className="w-full h-[92px] object-cover block"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-1.5 bg-black/70 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveGalleryImage(idx, -1)}
                          disabled={idx === 0}
                          aria-label="Move left"
                          className="p-1 text-white disabled:opacity-30 cursor-pointer bg-transparent border-0"
                        >
                          <ArrowLeft className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveGalleryImage(idx, 1)}
                          disabled={idx === form.gallery.length - 1}
                          aria-label="Move right"
                          className="p-1 text-white disabled:opacity-30 cursor-pointer bg-transparent border-0"
                        >
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          updateField(
                            "gallery",
                            form.gallery.filter((_, i) => i !== idx)
                          )
                        }
                        aria-label="Remove gallery photo"
                        className="p-1 text-red-300 hover:text-red-500 cursor-pointer bg-transparent border-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Live Intrio Project Card Preview */}
          <div className="bg-[var(--bg-light)] border border-black/10 p-6">
            <div className="subtitle mb-3">Live Card Preview</div>
            <div className="hover relative overflow-hidden bg-[var(--bg-dark-1)]">
              <div className="relative text-white overflow-hidden">
                <Image
                  src="/images/misc/up-right-arrow.webp"
                  alt=""
                  width={60}
                  height={60}
                  className="absolute top-0 right-0 z-[2] w-[60px] p-4 hover-op-1"
                />
                <div className="absolute top-0 left-0 w-3/4 z-[4] p-5">
                  <h3 className="text-[24px] leading-[1.1] text-white mb-0">
                    {form.title || "Project Title Preview"}
                  </h3>
                </div>
                <Image
                  src={form.image || "/images/projects-wide/1.webp"}
                  alt="Card preview"
                  width={600}
                  height={400}
                  className="w-full h-[240px] object-cover hover-scale-1-2 block"
                />
                <div className="gradient-edge-top opacity-60 h-[70%]" />
                <div className="absolute bottom-0 left-0 z-[4] m-5 flex flex-wrap gap-2">
                  {form.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="bg-black/25 backdrop-blur-[10px] px-3 py-1.5 text-[12px] leading-none text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
