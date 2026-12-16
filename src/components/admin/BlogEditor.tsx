"use client";

import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  CircleAlert,
  Globe,
  HelpCircle,
  Plus,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { ImageField } from "@/components/admin/ImageField";
import { FxButton } from "@/components/ui/FxButton";
import { popularTags, type BlogPost } from "@/data/blog";
import { slugifyProjectTitle } from "@/lib/slug";

interface BlogEditorProps {
  initialBlog?: BlogPost;
  existingSlugs: { id: string; slug: string }[];
  saving?: boolean;
  serverError?: string | null;
  onSave: (blog: BlogPost) => Promise<void> | void;
  onCancel: () => void;
}

export interface SeoCheckItem {
  label: string;
  passed: boolean;
  points: number;
}

export function evaluateBlogSeo(blog: {
  title: string;
  slug: string;
  focusKeyword: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  conclusion: string;
  image: string;
  imageAlt: string;
  principles: Array<{ title: string; body: string }>;
  faqs: Array<{ question: string; answer: string }>;
  tags: string[];
}): { score: number; wordCount: number; checks: SeoCheckItem[] } {
  const kw = blog.focusKeyword.trim().toLowerCase();
  const titleLower = blog.title.toLowerCase();
  const slugLower = blog.slug.toLowerCase();
  const slugWords = kw ? kw.split(/\s+/).filter(Boolean).join("-") : "";
  const effectiveMetaTitle = (blog.metaTitle || blog.title).trim();
  const effectiveMetaDesc = (blog.metaDescription || blog.intro).trim();

  const allText = [
    blog.title,
    blog.intro,
    blog.conclusion,
    ...blog.principles.map((p) => `${p.title} ${p.body}`),
    ...blog.faqs.map((f) => `${f.question} ${f.answer}`),
  ]
    .join(" ")
    .trim();

  const wordCount = allText ? allText.split(/\s+/).filter(Boolean).length : 0;

  const checks: SeoCheckItem[] = [
    {
      label: "Focus keyword set & included in H1 Title",
      passed: Boolean(kw && titleLower.includes(kw)),
      points: 15,
    },
    {
      label: "Focus keyword present in URL slug",
      passed: Boolean(kw && (slugLower.includes(slugWords) || slugLower.includes(kw))),
      points: 10,
    },
    {
      label: "Focus keyword present in Meta Title",
      passed: Boolean(kw && effectiveMetaTitle.toLowerCase().includes(kw)),
      points: 10,
    },
    {
      label: "Meta Title optimal length (35–60 chars)",
      passed: effectiveMetaTitle.length >= 35 && effectiveMetaTitle.length <= 65,
      points: 10,
    },
    {
      label: "Focus keyword in Meta Description",
      passed: Boolean(kw && effectiveMetaDesc.toLowerCase().includes(kw)),
      points: 10,
    },
    {
      label: "Meta Description optimal length (110–160 chars)",
      passed: effectiveMetaDesc.length >= 110 && effectiveMetaDesc.length <= 165,
      points: 10,
    },
    {
      label: "Focus keyword used in opening Intro",
      passed: Boolean(kw && blog.intro.toLowerCase().includes(kw)),
      points: 10,
    },
    {
      label: "Featured image + descriptive Alt Text set",
      passed: Boolean(blog.image.trim() && blog.imageAlt.trim().length >= 8),
      points: 10,
    },
    {
      label: "Article depth >= 300 words & 3+ H2 sections",
      passed: wordCount >= 300 && blog.principles.length >= 3,
      points: 10,
    },
    {
      label: "Rich snippet FAQs or category tags added",
      passed: blog.faqs.length >= 1 || blog.tags.length >= 2,
      points: 5,
    },
  ];

  const score = checks.reduce((sum, item) => sum + (item.passed ? item.points : 0), 0);
  return { score, wordCount, checks };
}

function buildInitialBlog(initialBlog?: BlogPost): BlogPost {
  if (initialBlog) {
    return {
      ...initialBlog,
      principles: initialBlog.principles.map((p) => ({ ...p })),
      faqs: initialBlog.faqs.map((f) => ({ ...f })),
      tags: [...initialBlog.tags],
    };
  }

  const todayIso = new Date().toISOString().slice(0, 10);
  const displayDate = new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return {
    id: "",
    slug: "",
    title: "",
    excerpt: "",
    image: "/images/blog/1.webp",
    imageAlt: "",
    ogImage: "",
    author: "Eagle Interior Wala Editorial",
    avatar: "/images/testimonial/1.webp",
    date: displayDate,
    isoDate: todayIso,
    readTime: "4 min read",
    tags: ["Interior Design"],
    intro: "",
    principles: [
      { title: "", body: "" },
      { title: "", body: "" },
      { title: "", body: "" },
    ],
    faqs: [{ question: "", answer: "" }],
    conclusion: "",
    published: true,
    focusKeyword: "",
    metaTitle: "",
    metaDescription: "",
    canonicalUrl: "",
    noIndex: false,
    updatedAt: new Date().toISOString(),
  };
}

export function BlogEditor({
  initialBlog,
  existingSlugs,
  saving = false,
  serverError = null,
  onSave,
  onCancel,
}: BlogEditorProps) {
  const isEditing = Boolean(initialBlog);
  const [form, setForm] = useState<BlogPost>(() => buildInitialBlog(initialBlog));
  const [slugTouched, setSlugTouched] = useState(isEditing);
  const [tagInput, setTagInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const seoReport = useMemo(() => evaluateBlogSeo(form), [form]);

  const updateField = <K extends keyof BlogPost>(key: K, value: BlogPost[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleTitleChange = (title: string) => {
    setForm((prev) => ({
      ...prev,
      title,
      slug: slugTouched ? prev.slug : slugifyProjectTitle(title),
    }));
  };

  const handleAddTag = (tagValue?: string) => {
    const clean = (tagValue ?? tagInput).trim();
    if (!clean || form.tags.includes(clean)) {
      if (!tagValue) setTagInput("");
      return;
    }
    updateField("tags", [...form.tags, clean]);
    if (!tagValue) setTagInput("");
  };

  const handleRemoveTag = (tag: string) => {
    updateField(
      "tags",
      form.tags.filter((t) => t !== tag)
    );
  };

  const updatePrinciple = (
    idx: number,
    field: "title" | "body",
    val: string
  ) => {
    const next = form.principles.map((p, i) =>
      i === idx ? { ...p, [field]: val } : p
    );
    updateField("principles", next);
  };

  const movePrinciple = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= form.principles.length) return;
    const next = [...form.principles];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    updateField("principles", next);
  };

  const updateFaq = (
    idx: number,
    field: "question" | "answer",
    val: string
  ) => {
    const next = form.faqs.map((f, i) =>
      i === idx ? { ...f, [field]: val } : f
    );
    updateField("faqs", next);
  };

  const autoGenerateSeo = () => {
    const kw = form.focusKeyword.trim();
    const baseTitle = form.title.trim() || "Interior Design Guide";
    const nextMetaTitle =
      baseTitle.length <= 45
        ? `${baseTitle} | Eagle Interior Wala`
        : baseTitle.slice(0, 58);

    const rawDesc =
      form.excerpt.trim() ||
      form.intro.trim() ||
      `Explore ${kw || baseTitle} insights for Thane & Bhiwandi homes by Eagle Interior Wala.`;
    const nextMetaDesc = rawDesc.slice(0, 155);

    setForm((prev) => ({
      ...prev,
      metaTitle: prev.metaTitle.trim() || nextMetaTitle,
      metaDescription: prev.metaDescription.trim() || nextMetaDesc,
      imageAlt:
        prev.imageAlt.trim() ||
        `${baseTitle} — Eagle Interior Wala interior design`,
      readTime: `${Math.max(1, Math.ceil(seoReport.wordCount / 200))} min read`,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanTitle = form.title.trim();
    const cleanSlug = slugifyProjectTitle(form.slug || cleanTitle);

    if (!cleanTitle) {
      setError("Article title (H1) is required.");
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
      setError(`Slug "/blog/${cleanSlug}" already exists. Choose a unique slug.`);
      return;
    }

    const cleanPrinciples = form.principles
      .map((p) => ({ title: p.title.trim(), body: p.body.trim() }))
      .filter((p) => p.title && p.body);

    const cleanFaqs = form.faqs
      .map((f) => ({ question: f.question.trim(), answer: f.answer.trim() }))
      .filter((f) => f.question && f.answer);

    const iso = form.isoDate || new Date().toISOString().slice(0, 10);
    const displayDate =
      form.date ||
      new Date(iso).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

    await onSave({
      ...form,
      title: cleanTitle,
      slug: cleanSlug,
      isoDate: iso,
      date: displayDate,
      readTime:
        form.readTime.trim() ||
        `${Math.max(1, Math.ceil(seoReport.wordCount / 200))} min read`,
      excerpt: form.excerpt.trim() || form.intro.trim().slice(0, 160),
      imageAlt: form.imageAlt.trim() || cleanTitle,
      ogImage: form.ogImage.trim() || form.image,
      principles: cleanPrinciples,
      faqs: cleanFaqs,
      metaTitle: form.metaTitle.trim() || `${cleanTitle} | Eagle Interior Wala`,
      metaDescription:
        form.metaDescription.trim() ||
        form.excerpt.trim() ||
        form.intro.trim().slice(0, 155),
      updatedAt: new Date().toISOString(),
    });
  };

  const labelClass =
    "block text-[12px] uppercase tracking-wider font-semibold text-[var(--heading-font-color)] mb-2";
  const inputClass =
    "w-full px-3.5 py-2.5 bg-white border border-black/15 text-[var(--heading-font-color)] outline-none focus:border-[var(--primary-color)] transition-colors";

  const previewSlug = form.slug || slugifyProjectTitle(form.title) || "your-article-slug";
  const activeError = error || serverError;
  const metaTitleLen = (form.metaTitle || form.title).length;
  const metaDescLen = (form.metaDescription || form.intro).length;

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
            <span>Back to Blog Posts</span>
          </button>
          <h2 className="mb-0">
            {isEditing ? "Edit SEO Blog Article" : "Create SEO Blog Article"}
          </h2>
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
                ? "Update Article"
                : "Publish Article"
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
        {/* Left Column: Article Content, H2 Sections, FAQs */}
        <div className="xl:col-span-7 space-y-6">
          <div className="bg-[var(--bg-light)] border border-black/10 p-6 sm:p-8 space-y-5">
            <div className="subtitle mb-0">Article Content</div>

            <div>
              <label htmlFor="blog-title" className={labelClass}>
                Article Title (H1) *
              </label>
              <input
                id="blog-title"
                type="text"
                value={form.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Japandi Interior Design Guide for Modern Homes"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="blog-slug" className={labelClass}>
                SEO URL Slug *
              </label>
              <div className="flex items-stretch border border-black/15 bg-white">
                <span className="px-3 py-2.5 bg-[var(--bg-default)] text-[13px] text-[var(--body-font-color)] border-r border-black/10 flex items-center">
                  /blog/
                </span>
                <input
                  id="blog-slug"
                  type="text"
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    updateField("slug", slugifyProjectTitle(e.target.value));
                  }}
                  placeholder="japandi-interior-design-guide"
                  className="flex-1 px-3 py-2.5 text-[var(--heading-font-color)] outline-none border-0 bg-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="blog-author" className={labelClass}>
                  Author
                </label>
                <input
                  id="blog-author"
                  type="text"
                  value={form.author}
                  onChange={(e) => updateField("author", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="blog-date" className={labelClass}>
                  Publish Date
                </label>
                <input
                  id="blog-date"
                  type="date"
                  value={form.isoDate}
                  onChange={(e) => {
                    const iso = e.target.value;
                    updateField("isoDate", iso);
                    if (iso) {
                      updateField(
                        "date",
                        new Date(iso).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })
                      );
                    }
                  }}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="blog-readtime" className={labelClass}>
                  Read Time
                </label>
                <input
                  id="blog-readtime"
                  type="text"
                  value={form.readTime}
                  onChange={(e) => updateField("readTime", e.target.value)}
                  placeholder="4 min read"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="blog-excerpt" className={labelClass}>
                Card Excerpt (Listing Summary)
              </label>
              <textarea
                id="blog-excerpt"
                rows={2}
                value={form.excerpt}
                onChange={(e) => updateField("excerpt", e.target.value)}
                placeholder="Short summary shown on the blog listing card..."
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="blog-intro" className={labelClass}>
                Opening Intro Paragraph
              </label>
              <textarea
                id="blog-intro"
                rows={4}
                value={form.intro}
                onChange={(e) => updateField("intro", e.target.value)}
                placeholder="Include your primary focus keyword naturally in the first 2 sentences..."
                className={inputClass}
              />
            </div>

            {/* Tags */}
            <div>
              <label className={labelClass}>Article Tags</label>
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
              <div className="flex gap-2 mb-2.5">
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
                  placeholder="Add custom tag..."
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => handleAddTag()}
                  className="px-4 bg-[var(--primary-color)] text-white text-[13px] uppercase tracking-wider font-semibold hover:bg-[var(--bg-dark-1)] transition-colors cursor-pointer border-0 shrink-0 inline-flex items-center gap-1"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {popularTags.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => handleAddTag(preset)}
                    className="px-2.5 py-1 text-[11px] bg-black/5 text-[var(--body-font-color)] hover:bg-[var(--primary-color)] hover:text-white transition-colors cursor-pointer border-0"
                  >
                    + {preset}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Structured H2 Sections */}
          <div className="bg-[var(--bg-light)] border border-black/10 p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="subtitle mb-0">Structured Article Sections (H2)</div>
                <p className="text-[13px] mb-0">
                  Clear numbered H2 headings boost readability and Google featured snippets.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  updateField("principles", [
                    ...form.principles,
                    { title: "", body: "" },
                  ])
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-[var(--bg-dark-1)] text-white text-[12px] uppercase tracking-wider hover:bg-[var(--primary-color)] transition-colors cursor-pointer border-0 shrink-0"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Section</span>
              </button>
            </div>

            <div className="space-y-4">
              {form.principles.map((section, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[var(--bg-default)]/55 border border-black/10 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] uppercase tracking-wider font-bold text-[var(--primary-color)]">
                      Section #{idx + 1} (H2)
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => movePrinciple(idx, -1)}
                        disabled={idx === 0}
                        aria-label="Move section up"
                        className="p-1 bg-white border border-black/10 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => movePrinciple(idx, 1)}
                        disabled={idx === form.principles.length - 1}
                        aria-label="Move section down"
                        className="p-1 bg-white border border-black/10 disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          updateField(
                            "principles",
                            form.principles.filter((_, i) => i !== idx)
                          )
                        }
                        aria-label="Delete section"
                        className="p-1 bg-white border border-black/10 text-red-700 hover:bg-red-700 hover:text-white cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={section.title}
                    onChange={(e) => updatePrinciple(idx, "title", e.target.value)}
                    placeholder="Section H2 Heading (e.g. Maximize Daylight & Sightlines)"
                    className={inputClass}
                  />
                  <textarea
                    rows={3}
                    value={section.body}
                    onChange={(e) => updatePrinciple(idx, "body", e.target.value)}
                    placeholder="Detailed explanation, actionable tips, materials, or measurements..."
                    className={inputClass}
                  />
                </div>
              ))}
            </div>

            <div>
              <label htmlFor="blog-conclusion" className={labelClass}>
                Conclusion / Takeaway
              </label>
              <textarea
                id="blog-conclusion"
                rows={3}
                value={form.conclusion}
                onChange={(e) => updateField("conclusion", e.target.value)}
                placeholder="Wrap up the article with a clear design takeaway or consultation callout..."
                className={inputClass}
              />
            </div>
          </div>

          {/* Per-Article FAQ Schema Builder */}
          <div className="bg-[var(--bg-light)] border border-black/10 p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="subtitle mb-0 inline-flex items-center gap-1.5">
                  <HelpCircle className="h-4 w-4 text-[var(--primary-color)]" />
                  <span>Article FAQs (Rich Snippet Schema)</span>
                </div>
                <p className="text-[13px] mb-0">
                  Adding Q&amp;As auto-generates Google <code>FAQPage</code> JSON-LD on this post.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  updateField("faqs", [...form.faqs, { question: "", answer: "" }])
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-[var(--bg-dark-1)] text-white text-[12px] uppercase tracking-wider hover:bg-[var(--primary-color)] transition-colors cursor-pointer border-0 shrink-0"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add FAQ</span>
              </button>
            </div>

            <div className="space-y-3">
              {form.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[var(--bg-default)]/55 border border-black/10 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] uppercase tracking-wider font-semibold text-[var(--heading-font-color)]">
                      FAQ #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateField(
                          "faqs",
                          form.faqs.filter((_, i) => i !== idx)
                        )
                      }
                      aria-label="Remove FAQ"
                      className="p-1 text-red-700 hover:text-red-900 bg-transparent border-0 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => updateFaq(idx, "question", e.target.value)}
                    placeholder="Question (e.g. How long does kitchen layout planning take?)"
                    className={inputClass}
                  />
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) => updateFaq(idx, "answer", e.target.value)}
                    placeholder="Concise, helpful answer..."
                    className={inputClass}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Live SEO Score Analyzer + SERP Preview + Cover Media */}
        <div className="xl:col-span-5 space-y-6">
          {/* Live SEO Score Meter */}
          <div className="bg-[var(--bg-dark-1)] text-light p-6 space-y-5 border border-white/10">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-[var(--primary-color)] font-semibold mb-1">
                  Live SEO Analyzer
                </div>
                <h3 className="text-white mb-0 text-[22px]">
                  Optimization Score: {seoReport.score}/100
                </h3>
              </div>
              <span
                className={`px-3 py-1 text-[12px] uppercase tracking-wider font-semibold ${
                  seoReport.score >= 80
                    ? "bg-emerald-700 text-white"
                    : seoReport.score >= 50
                    ? "bg-[var(--primary-color)] text-white"
                    : "bg-red-800 text-white"
                }`}
              >
                {seoReport.score >= 80
                  ? "Strong SEO"
                  : seoReport.score >= 50
                  ? "Needs Polish"
                  : "Weak SEO"}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-white/15 overflow-hidden">
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${seoReport.score}%`,
                  backgroundColor:
                    seoReport.score >= 80
                      ? "#10b981"
                      : seoReport.score >= 50
                      ? "#805231"
                      : "#dc2626",
                }}
              />
            </div>

            <div className="text-[13px] text-white/75 flex items-center justify-between">
              <span>Word Count: {seoReport.wordCount} words</span>
              <span>H2 Sections: {form.principles.filter((p) => p.title.trim()).length}</span>
            </div>

            <ul className="m-0 p-0 list-none space-y-2 pt-2 border-t border-white/15">
              {seoReport.checks.map((item) => (
                <li
                  key={item.label}
                  className="flex items-start gap-2 text-[13px] leading-snug"
                >
                  {item.passed ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <CircleAlert className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                  )}
                  <span className={item.passed ? "text-white/90" : "text-white/65"}>
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* SEO Metadata & Google SERP Preview */}
          <div className="bg-[var(--bg-light)] border border-black/10 p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div className="subtitle mb-0">SEO Meta Controls</div>
              <button
                type="button"
                onClick={autoGenerateSeo}
                className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider font-semibold text-[var(--primary-color)] hover:underline cursor-pointer bg-transparent border-0 p-0"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Auto-Fill Meta</span>
              </button>
            </div>

            <div>
              <label htmlFor="blog-kw" className={labelClass}>
                Primary Focus Keyword
              </label>
              <input
                id="blog-kw"
                type="text"
                value={form.focusKeyword}
                onChange={(e) => updateField("focusKeyword", e.target.value)}
                placeholder="e.g. japandi interior design"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="blog-meta-title" className={labelClass}>
                Meta Title (
                <span
                  className={
                    metaTitleLen >= 35 && metaTitleLen <= 65
                      ? "text-emerald-700"
                      : "text-amber-700"
                  }
                >
                  {metaTitleLen}/60
                </span>
                )
              </label>
              <input
                id="blog-meta-title"
                type="text"
                value={form.metaTitle}
                onChange={(e) => updateField("metaTitle", e.target.value)}
                placeholder={`${form.title || "Article Title"} | Eagle Interior Wala`}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="blog-meta-desc" className={labelClass}>
                Meta Description (
                <span
                  className={
                    metaDescLen >= 110 && metaDescLen <= 165
                      ? "text-emerald-700"
                      : "text-amber-700"
                  }
                >
                  {metaDescLen}/160
                </span>
                )
              </label>
              <textarea
                id="blog-meta-desc"
                rows={3}
                value={form.metaDescription}
                onChange={(e) => updateField("metaDescription", e.target.value)}
                placeholder="Write a compelling summary including your focus keyword..."
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="blog-canonical" className={labelClass}>
                Canonical URL Override (Optional)
              </label>
              <input
                id="blog-canonical"
                type="text"
                value={form.canonicalUrl}
                onChange={(e) => updateField("canonicalUrl", e.target.value)}
                placeholder={`Default: /blog/${previewSlug}`}
                className={inputClass}
              />
            </div>

            <label className="flex items-center gap-2.5 p-3 bg-[var(--bg-default)]/60 border border-black/10 cursor-pointer">
              <input
                type="checkbox"
                checked={form.noIndex}
                onChange={(e) => updateField("noIndex", e.target.checked)}
                className="accent-[var(--primary-color)] h-4 w-4"
              />
              <span className="text-[13px] text-[var(--heading-font-color)]">
                Set <code>noindex</code> (hide this article from Google search)
              </span>
            </label>

            {/* Google Search Result Preview */}
            <div className="p-4 bg-white border border-black/10">
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[var(--primary-color)] mb-2">
                <Globe className="h-3.5 w-3.5" />
                <span>Google SERP Preview</span>
              </div>
              <div className="text-[12px] text-[#006621] mb-1 truncate">
                https://eagleinteriorwala.com/blog/{previewSlug}
              </div>
              <div className="text-[18px] text-[#1a0dab] font-medium leading-snug mb-1">
                {form.metaTitle || `${form.title || "Untitled Article"} | Eagle Interior Wala`}
              </div>
              <div className="text-[13px] text-[#545454] leading-relaxed line-clamp-2">
                {form.metaDescription ||
                  form.excerpt ||
                  form.intro ||
                  "Interior design, flooring & ceiling tips for Thane and Bhiwandi homes by Eagle Interior Wala."}
              </div>
            </div>
          </div>

          {/* Media & Alt Text */}
          <div className="bg-[var(--bg-light)] border border-black/10 p-6 space-y-5">
            <div className="subtitle mb-0">Featured Image &amp; Alt SEO</div>

            <ImageField
              label="Featured Cover Image"
              value={form.image}
              onChange={(url) => updateField("image", url)}
            />

            <div>
              <label htmlFor="blog-img-alt" className={labelClass}>
                Image Alt Text (Required for Image SEO)
              </label>
              <input
                id="blog-img-alt"
                type="text"
                value={form.imageAlt}
                onChange={(e) => updateField("imageAlt", e.target.value)}
                placeholder="Describe the interior photo including your keyword..."
                className={inputClass}
              />
            </div>

            <ImageField
              label="Social Share OG Image (Optional)"
              value={form.ogImage}
              onChange={(url) => updateField("ogImage", url)}
              hint="Defaults to Featured Cover Image if left blank."
            />
          </div>
        </div>
      </div>
    </form>
  );
}
