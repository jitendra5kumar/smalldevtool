"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { API_URL } from "@/lib/api";
import { Trash2, Edit, Plus, Eye, EyeOff, Star } from "lucide-react";

// Dynamically import ReactQuill to avoid SSR issues
const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

// Import ReactQuill styles
import "react-quill/dist/quill.snow.css";

type BlogItem = {
  _id?: string;
  slug: string;
  title: string;
  excerpt?: string;
  content: string;
  author?: string;
  tags?: string[];
  featured?: boolean;
  category?: string;
  image?: string;
  published?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  readTime?: string;
  keywords?: string[];
};

type Toast = {
  id: string;
  message: string;
  type: "success" | "error";
};

const ToastNotification = ({ toasts, onRemove }: { toasts: Toast[]; onRemove: (id: string) => void }) => (
  <div className="fixed bottom-4 right-4 z-50 space-y-2">
    {toasts.map((toast) => (
      <div
        key={toast.id}
        className={`rounded-lg px-4 py-3 text-white shadow-lg animate-slide-in ${toast.type === "success" ? "bg-emerald-500" : "bg-red-500"}`}
        onAnimationEnd={() => setTimeout(() => onRemove(toast.id), 2000)}
      >
        {toast.message}
      </div>
    ))}
  </div>
);

export default function AdminBlogManager() {
  const [posts, setPosts] = useState<BlogItem[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"list" | "create">("list");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "published" | "draft">("all");
  const [form, setForm] = useState<BlogItem>({ slug: "", title: "", content: "", published: true });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);

  // Kept for this browser tab only.
  const [token, setToken] = useState("");
  const authHeaders = (value = token): Record<string, string> => (value.trim() ? { Authorization: `Bearer ${value.trim()}` } : {});

  const requireOk = async (res: Response, fallback: string) => {
    if (res.ok) return;
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || fallback);
  };

  const generateSlug = (title: string): string => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-+|-+$/g, "");
  };

  const showToast = (message: string, type: "success" | "error") => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  async function fetchPosts(value = token) {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/blogs?limit=500`, { headers: authHeaders(value) });
      if (!res.ok) throw new Error("Failed to fetch");
      const json = await res.json();
      const items = json.items || json || [];
      setPosts(items);
      filterPosts(items, searchTerm, filterStatus);
    } catch (e) {
      showToast("Failed to load posts", "error");
    } finally {
      setLoading(false);
    }
  }

  const filterPosts = (items: BlogItem[], term: string, status: "all" | "published" | "draft") => {
    let filtered = items;

    if (term) {
      filtered = filtered.filter((p) => p.title.toLowerCase().includes(term.toLowerCase()) || p.slug.toLowerCase().includes(term.toLowerCase()));
    }

    if (status === "published") {
      filtered = filtered.filter((p) => p.published);
    } else if (status === "draft") {
      filtered = filtered.filter((p) => !p.published);
    }

    setFilteredPosts(filtered);
  };

  useEffect(() => {
    const saved = sessionStorage.getItem("adminToken") || "";
    setToken(saved);
    fetchPosts(saved);
  }, []);

  useEffect(() => {
    filterPosts(posts, searchTerm, filterStatus);
  }, [searchTerm, filterStatus, posts]);

  function setField<K extends keyof BlogItem>(k: K, v: BlogItem[K]) {
    setForm((s) => {
      const updated = { ...s, [k]: v };
      // Auto-generate slug from title (only when creating, not editing)
      if (k === "title" && !editingId && !slugManuallyEdited) {
        updated.slug = generateSlug(v as string);
      }
      return updated;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.slug.trim() || !form.content.trim()) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    setSubmitLoading(true);
    try {
      const payload = {
        ...form,
        tags: (form.tags || []).filter(Boolean),
        keywords: (form.keywords || []).filter(Boolean)
      };

      if (editingId) {
        const res = await fetch(`${API_URL}/api/blogs/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json", ...authHeaders() },
          body: JSON.stringify(payload)
        });
        await requireOk(res, "Update failed");
        showToast("Post updated successfully!", "success");
      } else {
        const res = await fetch(`${API_URL}/api/blogs`, {
          method: "POST",
          headers: { "Content-Type": "application/json", ...authHeaders() },
          body: JSON.stringify(payload)
        });
        await requireOk(res, "Create failed");
        showToast("Post created successfully!", "success");
      }

      setForm({ slug: "", title: "", content: "", published: true });
      setEditingId(null);
      setActiveTab("list");
      await fetchPosts();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to save post", "error");
    } finally {
      setSubmitLoading(false);
    }
  }

  function editPost(post: BlogItem) {
    setEditingId(post._id || null);
    setForm(post);
    setSlugManuallyEdited(false);
    setActiveTab("create");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deletePost(id?: string, title?: string) {
    if (!id) return;
    if (!confirm(`Delete "${title}"?`)) return;

    try {
      const res = await fetch(`${API_URL}/api/blogs/${id}`, { method: "DELETE", headers: authHeaders() });
      await requireOk(res, "Delete failed");
      showToast("Post deleted successfully!", "success");
      await fetchPosts();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to delete post", "error");
    }
  }

  const stats = {
    total: posts.length,
    published: posts.filter((p) => p.published).length,
    draft: posts.filter((p) => !p.published).length,
    featured: posts.filter((p) => p.featured).length
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        {/* Header */}
        <div className="border-b border-slate-200 bg-white shadow-sm">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">Blog Manager</h1>
                <p className="mt-1 text-slate-600">Manage your blog posts and content</p>
              </div>
              <button
                onClick={() => {
                  setForm({ slug: "", title: "", content: "", published: true });
                  setEditingId(null);
                  setActiveTab("create");
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-white hover:shadow-lg transition"
              >
                <Plus className="h-5 w-5" />
                New Post
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sessionStorage.setItem("adminToken", token.trim());
                fetchPosts();
              }}
              className="mt-4 flex flex-wrap items-center gap-2"
            >
              <input
                type="password"
                aria-label="Admin token"
                placeholder="Admin token"
                autoComplete="off"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
              <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">
                Use token
              </button>
            </form>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {["total", "published", "draft", "featured"].map((key) => (
                <div key={key} className="rounded-lg bg-gradient-to-br from-slate-100 to-slate-50 p-3">
                  <p className="text-xs font-medium uppercase text-slate-600">{key}</p>
                  <p className="text-2xl font-bold text-slate-900">{stats[key as keyof typeof stats]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex gap-8">
              <button
                onClick={() => setActiveTab("list")}
                className={`px-1 py-4 font-medium border-b-2 transition ${
                  activeTab === "list" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-600 hover:text-slate-900"
                }`}
              >
                All Posts
              </button>
              <button
                onClick={() => setActiveTab("create")}
                className={`px-1 py-4 font-medium border-b-2 transition ${
                  activeTab === "create" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-600 hover:text-slate-900"
                }`}
              >
                {editingId ? "Edit Post" : "Create Post"}
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {activeTab === "list" ? (
            <div className="space-y-6">
              {/* Search & Filter */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <input
                  type="text"
                  placeholder="Search posts by title or slug..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as "all" | "published" | "draft")}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                >
                  <option value="all">All Posts</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>

              {/* Posts Table */}
              {loading ? (
                <div className="flex items-center justify-center rounded-lg border border-slate-200 bg-white p-8">
                  <div className="text-center">
                    <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-slate-300 border-t-blue-600"></div>
                    <p className="mt-3 text-slate-600">Loading posts...</p>
                  </div>
                </div>
              ) : filteredPosts.length === 0 ? (
                <div className="rounded-lg border border-slate-200 bg-white p-8 text-center">
                  <p className="text-slate-600">No posts found</p>
                </div>
              ) : (
                <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
                  <table className="w-full">
                    <thead className="border-b border-slate-200 bg-slate-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">Title</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">Category</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">Status</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">Featured</th>
                        <th className="px-4 py-3 text-right text-sm font-semibold text-slate-900">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {filteredPosts.map((p) => (
                        <tr key={p._id || p.slug} className="hover:bg-slate-50 transition">
                          <td className="px-4 py-3">
                            <div>
                              <p className="font-medium text-slate-900">{p.title}</p>
                              <p className="text-xs text-slate-500">/{p.slug}</p>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">{p.category || "—"}</span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              {p.published ? (
                                <>
                                  <Eye className="h-4 w-4 text-emerald-500" />
                                  <span className="text-sm text-emerald-600">Published</span>
                                </>
                              ) : (
                                <>
                                  <EyeOff className="h-4 w-4 text-amber-500" />
                                  <span className="text-sm text-amber-600">Draft</span>
                                </>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            {p.featured && <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => editPost(p)}
                                className="inline-flex items-center gap-1 rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-200 transition"
                              >
                                <Edit className="h-4 w-4" />
                                Edit
                              </button>
                              <button
                                onClick={() => deletePost(p._id, p.title)}
                                className="inline-flex items-center gap-1 rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-200 transition"
                              >
                                <Trash2 className="h-4 w-4" />
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ) : (
            /* Form */
            <div className="rounded-lg border border-slate-200 bg-white shadow-sm p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">{editingId ? "Edit Post" : "Create New Post"}</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Info */}
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">Post Title *</label>
                  <input
                    value={form.title || ""}
                    onChange={(e) => setField("title", e.target.value)}
                    placeholder="Enter post title"
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      Slug * 
                      {!editingId && !slugManuallyEdited && form.title && (
                        <span className="text-xs font-normal text-emerald-600 ml-2">✓ Auto-generated</span>
                      )}
                    </label>
                    <input
                      value={form.slug || ""}
                      onChange={(e) => {
                        setSlugManuallyEdited(true);
                        setField("slug", e.target.value);
                      }}
                      placeholder="url-friendly-slug"
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">Category</label>
                    <input
                      value={form.category || ""}
                      onChange={(e) => setField("category", e.target.value)}
                      placeholder="e.g., PDF Tools"
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                    />
                  </div>
                </div>

                {/* Excerpt & Description */}
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">Excerpt</label>
                  <textarea
                    value={form.excerpt || ""}
                    onChange={(e) => setField("excerpt", e.target.value)}
                    placeholder="Brief description for summaries"
                    rows={2}
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                  />
                </div>

                {/* Content */}
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">Content (Rich Text) *</label>
                  <div className="mb-2 text-xs text-slate-600 bg-blue-50 p-2 rounded border border-blue-200">
                    💡 <strong>Format Tips:</strong> Use bold, italic, headings, lists, links, and images. Content is saved as HTML.
                  </div>
                  <div className="bg-white rounded-lg border border-slate-300 overflow-hidden">
                    <ReactQuill
                      theme="snow"
                      value={form.content || ""}
                      onChange={(content) => setField("content", content)}
                      modules={{
                        toolbar: [
                          ["bold", "italic", "underline", "strike"],
                          ["blockquote", "code-block"],
                          [{ header: 1 }, { header: 2 }],
                          [{ list: "ordered" }, { list: "bullet" }],
                          ["link", "image"],
                          ["clean"]
                        ]
                      }}
                      placeholder="Write your blog post content here..."
                      style={{ height: "400px", marginBottom: "40px" }}
                    />
                  </div>
                </div>

                {/* Metadata */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">Author</label>
                    <input
                      value={form.author || ""}
                      onChange={(e) => setField("author", e.target.value)}
                      placeholder="SmallDevTool Team"
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">Read Time</label>
                    <input
                      value={form.readTime || ""}
                      onChange={(e) => setField("readTime", e.target.value)}
                      placeholder="e.g., 8 min read"
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                    />
                  </div>
                </div>

                {/* SEO */}
                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">SEO Title</label>
                  <input
                    value={form.seoTitle || ""}
                    onChange={(e) => setField("seoTitle", e.target.value)}
                    placeholder="SEO optimized title"
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-900 mb-2">SEO Description</label>
                  <textarea
                    value={form.seoDescription || ""}
                    onChange={(e) => setField("seoDescription", e.target.value)}
                    placeholder="Meta description for search engines"
                    rows={2}
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                  />
                </div>

                {/* Tags & Keywords */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">Tags (comma separated)</label>
                    <input
                      value={(form.tags || []).join(", ")}
                      onChange={(e) => setField("tags", e.target.value.split(",").map((t) => t.trim()))}
                      placeholder="tag1, tag2, tag3"
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">Keywords (comma separated)</label>
                    <input
                      value={(form.keywords || []).join(", ")}
                      onChange={(e) => setField("keywords", e.target.value.split(",").map((t) => t.trim()))}
                      placeholder="keyword1, keyword2"
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                    />
                  </div>
                </div>

                {/* Image & Status */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">Featured Image URL</label>
                    <input
                      value={form.image || ""}
                      onChange={(e) => setField("image", e.target.value)}
                      placeholder="https://example.com/image.jpg"
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                    />
                  </div>
                </div>

                {/* Checkboxes */}
                <div className="flex items-center gap-6 rounded-lg bg-slate-50 p-4">
                  <label className="inline-flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked={!!form.published} onChange={(e) => setField("published", e.target.checked)} className="h-4 w-4" />
                    <span className="text-sm font-medium text-slate-900">Published</span>
                  </label>
                  <label className="inline-flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked={!!form.featured} onChange={(e) => setField("featured", e.target.checked)} className="h-4 w-4" />
                    <span className="text-sm font-medium text-slate-900">Featured</span>
                  </label>
                </div>

                {/* Submit Buttons */}
                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    disabled={submitLoading}
                    className="flex-1 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 font-medium text-white hover:shadow-lg transition disabled:opacity-50"
                  >
                    {submitLoading ? "Saving..." : editingId ? "Update Post" : "Create Post"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setForm({ slug: "", title: "", content: "", published: true });
                      setEditingId(null);
                      setSlugManuallyEdited(false);
                      setActiveTab("list");
                    }}
                    className="rounded-lg border border-slate-300 px-4 py-3 font-medium text-slate-900 hover:bg-slate-50 transition"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>

      <ToastNotification toasts={toasts} onRemove={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))} />
    </>
  );
}
