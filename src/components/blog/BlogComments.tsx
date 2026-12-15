"use client";

import { useState, type FormEvent } from "react";
import { initialComments, type BlogComment } from "@/data/blog";

export function BlogComments() {
  const [comments, setComments] = useState<BlogComment[]>(initialComments);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setComments((prev) => [
      ...prev,
      {
        id: `c-${prev.length + 1}`,
        name: name.trim(),
        date: "Just now",
        avatar: "/images/testimonial/4.webp",
        text: message.trim(),
      },
    ]);
    setName("");
    setEmail("");
    setMessage("");
    setSubmitted(true);
  };

  const inputClass =
    "w-full px-3 py-2 mb-3 border-2 border-[#eeeeee] bg-black/[0.025] rounded-[2px] text-[#333333] outline-none focus:bg-[rgba(128,82,49,0.1)] transition-colors";

  return (
    <div id="blog-comment" className="mt-[40px]">
      <h4 className="mb-4">Comments ({comments.length})</h4>
      <div className="h-[15px]" />

      <ol className="m-0 p-0 list-none">
        {comments.map((comment) => (
          <li
            key={comment.id}
            className="relative min-h-[70px] mb-[20px] pb-[20px] border-b border-[#cccccc] text-[15px] leading-[1.6]"
          >
            <div className="absolute left-0 top-[5px]">
              <img
                src={comment.avatar}
                alt={comment.name}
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

          {submitted && (
            <div className="mb-3 px-4 py-2 bg-emerald-50 border border-emerald-200 text-emerald-800 text-[14px]">
              Your comment has been posted!
            </div>
          )}

          <p className="mt-3 mb-0">
            <button type="submit" className="btn-main">
              Send
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
