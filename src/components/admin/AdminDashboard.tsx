"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  FolderKanban,
  LogOut,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ProjectEditor } from "@/components/admin/ProjectEditor";
import { FxButton } from "@/components/ui/FxButton";
import { Reveal } from "@/components/ui/Reveal";
import type { ProjectItem } from "@/data/projects";

type FilterStatus = "all" | "published" | "draft";

interface AdminUser {
  userId: string;
  email: string;
  name: string;
  role: "admin";
}

export function AdminDashboard() {
  const router = useRouter();

  const [user, setUser] = useState<AdminUser | null>(null);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const [mode, setMode] = useState<"list" | "create" | "edit">("list");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<FilterStatus>("all");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function initWorkspace() {
      try {
        const meRes = await fetch("/api/auth/me");
        if (!active) return;
        if (!meRes.ok) {
          router.replace("/login");
          return;
        }
        const meData = (await meRes.json()) as { user: AdminUser | null };
        if (!active) return;
        if (!meData.user) {
          router.replace("/login");
          return;
        }
        setUser(meData.user);

        const projRes = await fetch("/api/projects?scope=admin");
        const projData = (await projRes.json()) as {
          projects?: ProjectItem[];
          error?: string;
        };
        if (!active) return;
        if (!projRes.ok) {
          setApiError(projData.error || "Failed to load projects from MongoDB.");
        } else {
          setProjects(projData.projects ?? []);
        }
      } catch {
        if (active) {
          setApiError("Unable to reach MongoDB API. Check your server and network.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void initWorkspace();

    return () => {
      active = false;
    };
  }, [router]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  const editingProject = useMemo(
    () => projects.find((p) => p.id === editingId),
    [projects, editingId]
  );

  const stats = useMemo(() => {
    const publishedCount = projects.filter((p) => p.published).length;
    const draftCount = projects.length - publishedCount;
    const totalGallery = projects.reduce((acc, p) => acc + p.gallery.length, 0);
    return {
      total: projects.length,
      published: publishedCount,
      drafts: draftCount,
      gallery: totalGallery,
    };
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (statusFilter === "published" && !p.published) return false;
      if (statusFilter === "draft" && p.published) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, search, statusFilter]);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[var(--bg-dark-1)] text-white flex items-center justify-center">
        <div className="text-center">
          <img
            src="/images/logo-white.webp"
            alt="Intrio"
            className="w-[140px] h-auto mx-auto mb-4 opacity-90"
          />
          <div className="text-[13px] uppercase tracking-[0.2em] text-white/60">
            Connecting to MongoDB Studio...
          </div>
        </div>
      </div>
    );
  }

  const handleSave = async (draft: ProjectItem) => {
    setSaving(true);
    setApiError(null);
    const isEdit = mode === "edit" && Boolean(draft.id);

    try {
      const endpoint = isEdit ? `/api/projects/${draft.id}` : "/api/projects";
      const method = isEdit ? "PATCH" : "POST";
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });

      const data = (await res.json()) as {
        project?: ProjectItem;
        error?: string;
      };

      if (!res.ok || !data.project) {
        setApiError(data.error || "Failed to save project.");
        setSaving(false);
        return;
      }

      const saved = data.project;
      setProjects((prev) =>
        isEdit
          ? prev.map((p) => (p.id === saved.id ? saved : p))
          : [saved, ...prev]
      );
      setMode("list");
      setEditingId(null);
      setToast(
        isEdit
          ? `Updated "${saved.title}" in MongoDB.`
          : `Published "${saved.title}" at /projects/${saved.slug}.`
      );
      router.refresh();
    } catch {
      setApiError("Network error while saving to MongoDB.");
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublished = async (project: ProjectItem) => {
    setApiError(null);
    try {
      const res = await fetch(`/api/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !project.published }),
      });
      const data = (await res.json()) as {
        project?: ProjectItem;
        error?: string;
      };
      if (!res.ok || !data.project) {
        setApiError(data.error || "Failed to update visibility.");
        return;
      }
      setProjects((prev) =>
        prev.map((p) => (p.id === project.id ? data.project! : p))
      );
      setToast(
        data.project.published
          ? `"${project.title}" is now Live.`
          : `"${project.title}" moved to Draft.`
      );
      router.refresh();
    } catch {
      setApiError("Network error while updating visibility.");
    }
  };

  const handleDelete = async (project: ProjectItem) => {
    setApiError(null);
    try {
      const res = await fetch(`/api/projects/${project.id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setApiError(data.error || "Failed to delete project.");
        return;
      }
      setProjects((prev) => prev.filter((p) => p.id !== project.id));
      setConfirmDeleteId(null);
      setToast(`Deleted "${project.title}" from MongoDB.`);
      router.refresh();
    } catch {
      setApiError("Network error while deleting project.");
    }
  };

  const handleReset = async () => {
    setApiError(null);
    try {
      const res = await fetch("/api/projects/reset", { method: "POST" });
      const data = (await res.json()) as {
        projects?: ProjectItem[];
        error?: string;
      };
      if (!res.ok || !data.projects) {
        setApiError(data.error || "Failed to reset demo projects.");
        return;
      }
      setProjects(data.projects);
      setConfirmReset(false);
      setToast("Restored 6 default Intrio projects in MongoDB.");
      router.refresh();
    } catch {
      setApiError("Network error while resetting demo projects.");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--bg-default)]">
      {/* Architectural Espresso Sidebar */}
      <aside className="lg:w-[275px] bg-[var(--bg-dark-1)] text-light shrink-0 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
        <div>
          <div className="p-6 lg:p-8 border-b border-white/10 flex items-center justify-between lg:block">
            <Link href="/" className="inline-block">
              <img
                src="/images/logo-white.webp"
                alt="Intrio"
                className="w-[135px] h-auto"
              />
            </Link>
            <div className="mt-0 lg:mt-3 text-[11px] uppercase tracking-[0.18em] text-white/50">
              Studio Admin Panel
            </div>
          </div>

          <nav className="p-4 lg:p-6 flex lg:flex-col gap-2 overflow-x-auto">
            <button
              type="button"
              onClick={() => {
                setMode("list");
                setEditingId(null);
                setApiError(null);
              }}
              className={`flex items-center gap-3 px-4 py-3 text-[14px] uppercase tracking-wider text-left transition-colors cursor-pointer border-0 shrink-0 ${
                mode === "list"
                  ? "bg-[var(--primary-color)] text-white font-medium"
                  : "bg-transparent text-white/75 hover:bg-white/5 hover:text-white"
              }`}
            >
              <FolderKanban className="h-4 w-4 shrink-0" />
              <span>Portfolio Projects</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setApiError(null);
                setMode("create");
              }}
              className={`flex items-center gap-3 px-4 py-3 text-[14px] uppercase tracking-wider text-left transition-colors cursor-pointer border-0 shrink-0 ${
                mode === "create"
                  ? "bg-[var(--primary-color)] text-white font-medium"
                  : "bg-transparent text-white/75 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Plus className="h-4 w-4 shrink-0" />
              <span>Add Project</span>
            </button>

            <Link
              href="/projects"
              className="flex items-center gap-3 px-4 py-3 text-[14px] uppercase tracking-wider text-white/75 hover:bg-white/5 hover:text-white no-underline transition-colors shrink-0"
            >
              <ExternalLink className="h-4 w-4 shrink-0" />
              <span>View Live Site</span>
            </Link>
          </nav>
        </div>

        {/* Bottom Studio Status & Sign Out */}
        <div className="hidden lg:block p-6 border-t border-white/10 space-y-4">
          <div className="p-4 bg-[var(--bg-dark-2)] border border-white/10">
            <div className="text-[11px] uppercase tracking-widest text-[var(--primary-color)] font-semibold mb-1">
              MongoDB Connected
            </div>
            <div className="text-[13px] text-white/85 leading-snug">
              Mongoose Live · Local /uploads Storage (R2 Ready)
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-2">
            <div className="min-w-0">
              <div className="text-[13px] font-medium text-white truncate">
                {user.name}
              </div>
              <div className="text-[12px] text-white/55 truncate">{user.email}</div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Sign out"
              title="Sign out"
              className="p-2.5 bg-white/10 text-white hover:bg-[var(--primary-color)] transition-colors cursor-pointer border-0"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-5 sm:p-8 lg:p-12 overflow-x-hidden">
        <div className="max-w-[1240px] mx-auto">
          {/* Mobile Sign Out Strip */}
          <div className="lg:hidden flex items-center justify-between gap-3 mb-6 pb-4 border-b border-black/10">
            <span className="text-[13px] text-[var(--body-font-color)]">
              Signed in as <strong>{user.email}</strong>
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[var(--bg-dark-1)] text-white text-[12px] uppercase tracking-wider cursor-pointer border-0"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>

          {/* API Error Banner */}
          {apiError && mode === "list" && (
            <div className="mb-6 px-5 py-3.5 bg-red-950/5 border-l-4 border-red-700 text-red-900 flex items-center gap-3">
              <AlertCircle className="h-5 w-5 text-red-700 shrink-0" />
              <span className="text-[14px]">{apiError}</span>
            </div>
          )}

          {/* Toast Notification */}
          <AnimatePresence>
            {toast && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-6 px-5 py-3.5 bg-[var(--bg-dark-1)] text-white flex items-center gap-3 border-l-4 border-[var(--primary-color)]"
              >
                <CheckCircle2 className="h-5 w-5 text-[var(--primary-color)] shrink-0" />
                <span className="text-[14px]">{toast}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {mode === "list" ? (
            <div className="space-y-8">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <Reveal variant="fadeInUp">
                    <div className="subtitle">Intrio Studio CMS</div>
                    <h1 className="text-[36px] md:text-[52px] leading-[1] mb-2">
                      Project Portfolio
                    </h1>
                    <p className="mb-0">
                      Create, curate, and publish dynamic interior design case studies in MongoDB.
                    </p>
                  </Reveal>
                </div>

                <FxButton
                  label="Add New Project"
                  arrow
                  onClick={() => {
                    setEditingId(null);
                    setApiError(null);
                    setMode("create");
                  }}
                />
              </div>

              {/* Architectural Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Total Projects", value: stats.total },
                  { label: "Published Live", value: stats.published },
                  { label: "Drafts", value: stats.drafts },
                  { label: "Gallery Images", value: stats.gallery },
                ].map((stat, idx) => (
                  <Reveal key={stat.label} variant="fadeInUp" delay={idx * 0.08}>
                    <div className="bg-[var(--bg-light)] border border-black/10 p-6">
                      <div className="text-[34px] leading-none text-[var(--heading-font-color)] mb-2">
                        {String(stat.value).padStart(2, "0")}
                      </div>
                      <div className="text-[13px] uppercase tracking-wider text-[var(--body-font-color)]">
                        {stat.label}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* Search, Filter & Reset Controls */}
              <div className="bg-[var(--bg-light)] border border-black/10 p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  {(["all", "published", "draft"] as FilterStatus[]).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setStatusFilter(status)}
                      className={`px-4 py-2 text-[13px] uppercase tracking-wider transition-colors cursor-pointer border-0 ${
                        statusFilter === status
                          ? "bg-[var(--primary-color)] text-white font-medium"
                          : "bg-black/5 text-[var(--heading-font-color)] hover:bg-black/10"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative flex-1 sm:w-[260px]">
                    <Search className="h-4 w-4 text-[var(--primary-color)] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search title, slug, tag..."
                      className="w-full pl-9 pr-3 py-2 bg-white border border-black/15 text-[14px] text-[var(--heading-font-color)] outline-none focus:border-[var(--primary-color)]"
                    />
                  </div>

                  {confirmReset ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void handleReset()}
                        className="px-3 py-2 bg-red-700 text-white text-[12px] uppercase tracking-wider cursor-pointer border-0"
                      >
                        Confirm Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="px-3 py-2 bg-black/10 text-[var(--heading-font-color)] text-[12px] uppercase tracking-wider cursor-pointer border-0"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-black/5 text-[var(--heading-font-color)] hover:bg-[var(--bg-dark-1)] hover:text-white text-[12px] uppercase tracking-wider transition-colors cursor-pointer border-0"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Reset Demo</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Projects Grid */}
              {filteredProjects.length === 0 ? (
                <div className="bg-[var(--bg-light)] border border-black/10 p-12 text-center">
                  <h3 className="mb-2">No Projects Found</h3>
                  <p className="mb-6">
                    Try adjusting your search query or create a new interior design project.
                  </p>
                  <FxButton
                    label="Create Project"
                    onClick={() => {
                      setEditingId(null);
                      setMode("create");
                    }}
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredProjects.map((project) => (
                    <div
                      key={project.id}
                      className="bg-[var(--bg-light)] border border-black/10 overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <div className="hover relative overflow-hidden bg-[var(--bg-dark-1)]">
                          <img
                            src={project.image || "/images/projects-wide/1.webp"}
                            alt={project.title}
                            className="w-full h-[240px] object-cover hover-scale-1-1 block"
                          />
                          <div className="gradient-edge-bottom h-1/2" />
                          <div className="absolute top-4 left-4 z-[2] flex items-center gap-2">
                            <span
                              className={`px-3 py-1 text-[11px] uppercase tracking-widest font-semibold ${
                                project.published
                                  ? "bg-[var(--primary-color)] text-white"
                                  : "bg-[var(--bg-dark-1)]/90 text-white/80"
                              }`}
                            >
                              {project.published ? "Live" : "Draft"}
                            </span>
                          </div>
                          <div className="absolute bottom-4 left-4 right-4 z-[2] text-white">
                            <div className="text-[12px] text-white/75 mb-1">
                              /projects/{project.slug}
                            </div>
                            <h3 className="text-[22px] leading-[1.2] text-white mb-0">
                              {project.title}
                            </h3>
                          </div>
                        </div>

                        <div className="p-6">
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-1 bg-[var(--bg-default)] text-[12px] text-[var(--heading-font-color)]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="text-[14px] text-[var(--body-font-color)] flex flex-wrap gap-x-4 gap-y-1">
                            <span>{project.location}</span>
                            <span>•</span>
                            <span>{project.year}</span>
                            <span>•</span>
                            <span>{project.gallery.length} Gallery Photos</span>
                          </div>
                        </div>
                      </div>

                      {/* Card Action Footer */}
                      <div className="px-6 py-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-2 bg-[var(--bg-default)]/40">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(project.id);
                              setApiError(null);
                              setMode("edit");
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[var(--bg-dark-1)] text-white text-[12px] uppercase tracking-wider hover:bg-[var(--primary-color)] transition-colors cursor-pointer border-0"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>

                          <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/5 text-[var(--heading-font-color)] hover:bg-black/10 text-[12px] uppercase tracking-wider no-underline transition-colors"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Preview</span>
                          </Link>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => void handleTogglePublished(project)}
                            title={project.published ? "Move to Draft" : "Publish Live"}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-black/5 text-[var(--heading-font-color)] hover:bg-black/10 text-[12px] uppercase tracking-wider cursor-pointer border-0"
                          >
                            {project.published ? (
                              <EyeOff className="h-3.5 w-3.5" />
                            ) : (
                              <Eye className="h-3.5 w-3.5" />
                            )}
                            <span>{project.published ? "Hide" : "Publish"}</span>
                          </button>

                          {confirmDeleteId === project.id ? (
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => void handleDelete(project)}
                                className="px-2.5 py-1.5 bg-red-700 text-white text-[12px] uppercase tracking-wider cursor-pointer border-0"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-2 py-1.5 bg-black/10 text-[var(--heading-font-color)] text-[12px] uppercase tracking-wider cursor-pointer border-0"
                              >
                                No
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(project.id)}
                              aria-label={`Delete ${project.title}`}
                              className="p-1.5 bg-black/5 text-red-700 hover:bg-red-700 hover:text-white transition-colors cursor-pointer border-0"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <ProjectEditor
              key={editingProject?.id ?? "new-project"}
              initialProject={mode === "edit" ? editingProject : undefined}
              existingSlugs={projects.map((p) => ({ id: p.id, slug: p.slug }))}
              saving={saving}
              serverError={apiError}
              onSave={handleSave}
              onCancel={() => {
                setMode("list");
                setEditingId(null);
                setApiError(null);
              }}
            />
          )}
        </div>
      </main>
    </div>
  );
}
