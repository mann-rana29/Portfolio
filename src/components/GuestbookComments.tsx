"use client";

import React, { useCallback, useEffect, useState } from "react";

interface CommentItem {
  name: string;
  content: string;
  created_at: string;
}

export function GuestbookComments({ pageId }: { pageId: string }) {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadComments = useCallback(async () => {
    try {
      const res = await fetch(`/api/comments?page_id=${encodeURIComponent(pageId)}`);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) setComments(data);
      }
    } catch {
      // Ignore transient errors
    }
  }, [pageId]);

  useEffect(() => {
    if (window.localStorage.getItem(`liked_${pageId}`)) {
      Promise.resolve().then(() => setLiked(true));
    }

    fetch(`/api/likes?page_id=${encodeURIComponent(pageId)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.count === "number") setLikes(data.count);
      })
      .catch(() => {});

    Promise.resolve().then(() => loadComments());
  }, [loadComments, pageId]);

  const handleLike = async () => {
    const nextLiked = !liked;
    const prev = likes;
    setLiked(nextLiked);
    setLikes(nextLiked ? prev + 1 : Math.max(0, prev - 1));

    if (nextLiked) window.localStorage.setItem(`liked_${pageId}`, "true");
    else window.localStorage.removeItem(`liked_${pageId}`);

    try {
      const res = await fetch(
        `/api/likes?page_id=${encodeURIComponent(pageId)}&action=${nextLiked ? "like" : "unlike"}`,
        { method: "POST" }
      );
      if (res.ok) {
        const data = await res.json();
        if (typeof data.count === "number") setLikes(data.count);
      }
    } catch {
      setLiked(!nextLiked);
      setLikes(prev);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || submitting) return;

    setSubmitting(true);
    try {
      const res = await fetch(`/api/comments?page_id=${encodeURIComponent(pageId)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, content }),
      });

      if (res.ok) {
        setContent("");
        await loadComments();
      } else {
        alert("Failed to submit comment. Please try again.");
      }
    } catch {
      alert("Failed to submit comment. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="guestbook"
      style={{
        padding: "56px 0",
        borderTop: "1px solid var(--border)",
        marginTop: "40px",
      }}
    >
      <div
        className="reveal visible"
        style={{
          maxWidth: "720px",
          margin: "0 auto",
          padding: "0 24px",
          boxSizing: "border-box",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "24px",
          }}
        >
          <h2 style={{ fontSize: "1.5rem", fontWeight: 500 }}>Comments</h2>

          <button
            type="button"
            onClick={handleLike}
            className={`minimal-like${liked ? " liked" : ""}`}
            title="Click Me"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span>{likes}</span>
          </button>
        </div>

        <div
          className="comments-wrapper"
          style={{
            border: "1px solid var(--border-mid)",
            padding: "clamp(16px, 4vw, 24px)",
            width: "100%",
            maxWidth: "100%",
            boxSizing: "border-box",
            background: "var(--surface)",
            marginTop: "24px",
            borderRadius: "6px",
          }}
        >
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              marginBottom: "32px",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name (Optional)"
              className="comment-name-input"
              style={{
                padding: "12px 16px",
                borderRadius: 0,
                border: "1px solid var(--border-mid)",
                background: "var(--bg)",
                color: "var(--text)",
                fontFamily: "var(--font)",
                fontSize: "16px",
                boxSizing: "border-box",
                width: "100%",
                outline: "none",
              }}
            />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Say hello..."
              required
              rows={3}
              className="comment-text-input"
              style={{
                padding: "12px 16px",
                borderRadius: 0,
                border: "1px solid var(--border-mid)",
                background: "var(--bg)",
                color: "var(--text)",
                fontFamily: "var(--font)",
                fontSize: "16px",
                resize: "vertical",
                boxSizing: "border-box",
                width: "100%",
                outline: "none",
              }}
            />
            <button
              type="submit"
              disabled={submitting}
              className="btn-fill"
              style={{
                alignSelf: "flex-end",
                padding: "10px 20px",
                borderRadius: 0,
                border: "1px solid var(--border-mid)",
                fontWeight: 600,
                cursor: "pointer",
                fontSize: "0.95rem",
              }}
            >
              {submitting ? "Posting..." : "Post Comment"}
            </button>
          </form>

          <div
            style={{
              marginBottom: "16px",
              fontSize: "0.85rem",
              color: "var(--text-muted)",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            {comments.length} Comments
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {comments.length === 0 ? (
              <div
                style={{
                  color: "var(--text-dim)",
                  fontSize: "0.95rem",
                  padding: "16px",
                }}
              >
                No comments yet. Be the first!
              </div>
            ) : (
              comments.map((comment, idx) => (
                <div key={`${comment.created_at}-${idx}`} className="comment-card">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      marginBottom: "8px",
                    }}
                  >
                    <strong
                      style={{
                        fontWeight: 600,
                        color: "var(--text)",
                        fontSize: "1.1rem",
                      }}
                    >
                      {comment.name || "Anonymous"}
                    </strong>
                    <span
                      style={{
                        color: "var(--text-muted)",
                        fontSize: "0.75rem",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      {new Date(comment.created_at).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <div
                    style={{
                      color: "var(--text-dim)",
                      lineHeight: 1.5,
                      fontSize: "0.95rem",
                      wordBreak: "break-word",
                    }}
                  >
                    {comment.content}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
