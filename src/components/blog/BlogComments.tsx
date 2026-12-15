"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import type { BlogComment } from "@/data/blog";

interface BlogCommentsProps {
  blogSlug: string;
}

export function BlogComments({ blogSlug }: BlogCommentsProps) {
  const [comments, setComments] = useState<BlogComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`/api/comments?slug=${encodeURIComponent(blogSlug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { comments?: BlogComment[] } | null) => {
        if (active && data?.comments) {
          setComments(data.comments);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [blogSlug]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitted(false);
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and comment.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          blogSlug,
          name: name.trim(),
          email: email.trim(),
          text: message.trim(),
        }),
      });
      const data = (await res.json()) as {
        comment?: BlogComment;
        error?: string;
      };
      if (!res.ok || !data.comment) {
        setError(data.error || "Unable to post comment.");
        setSubmitting(false);
        return;
      }
      setComments((prev) => [...prev, data.comment!]);
      setName("");
      setEmail("");
      setMessage("");
      setSubmitted(true);
    } catch {
      setError("Network error while posting comment.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full px-3 py-2 mb-3 border-2 border-[#eeeeee] bg-black/[0.025] rounded-[2px] text-[#333333] outline-none focus:bg-[rgba(128,82,49,0.1)] transition-colors";

  return (
    <div id="blog-comment" className="mt-[40px]">
      <h3 className="mb-4">Comments ({comments.length})</h3>
      <div className="h-[15px]" />

      {loading ? (
        <p className="text-[14px] opacity-70">Loading discussion...</p>
      ) : comments.length === 0 ? (
        <p className="text-[15px] opacity-75 mb-6">
          No comments yet. Share your thoughts below!
        </p>
      ) : (
        <ol className="m-0 p-0 list-none">
          {comments.map((comment) => (
            <li
              key={comment.id}
              className="relative min-h-[70px] mb-[20px] pb-[20px] border-b border-[#cccccc] text-[15px] leading-[1.6]"
            >
              <div className="absolute left-0 top-[5px]">
                <Image
                  src={comment.avatar}
                  alt={comment.name}
                  width={70}
                  height={70}
                  className="w-[70px] h-[70px] object-cover"
                />
              </div>

              <div className="ml-[85px] mb-[5px]">
                <span className="block font-bold text-[#555555]">{comment.name}</span>
                <span className="text-[12px] text-[var(--primary-color)]">{comment.date}</span>
                <span className="pl-[20px] ml-[20px] border-l border-[#dddddd] text-[12px]">
                  <a
                    href="#comment-form-wrapper"
                    className="text-[var(--body-font-color)] hover:text-[var(--primary-color)] no-underline"
                  >
                    Reply
                  </a>
                </span>
              </div>

              <div className="ml-[85px]">{comment.text}</div>
            </li>
          ))}
        </ol>
      )}

      <div className="h-[30px]" />

      {/* Comment Form */}
      <div id="comment-form-wrapper">
        <h4 className="mb-4">Leave a Comment</h4>
        <form onSubmit={handleSubmit}>
          <label className="block mb-1 font-medium">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className={inputClass}
          />

          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={inputClass}
          />

          <label className="block mb-1 font-medium">Message</label>
          <textarea
            rows={6}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            className={inputClass}
          />

          {error && (
            <div className="mb-3 px-4 py-2 bg-red-50 border border-red-200 text-red-800 text-[14px]">
              {error}
            </div>
          )}

          {submitted && (
            <div className="mb-3 px-4 py-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-[14px]">
              Your comment has been saved and posted!
            </div>
          )}

          <p className="mt-3 mb-0">
            <button type="submit" disabled={submitting} className="btn-main">
              {submitting ? "Posting..." : "Send"}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
