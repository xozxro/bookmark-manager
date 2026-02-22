"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import type { Collection } from "@/lib/schema";

interface AddBookmarkFormProps {
  collections: Collection[];
  onAdd: () => void;
  onClose: () => void;
}

export function AddBookmarkForm({ collections, onAdd, onClose }: AddBookmarkFormProps) {
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [collectionId, setCollectionId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim() || !title.trim() || loading) return;

    setLoading(true);
    try {
      const res = await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: url.trim(),
          title: title.trim(),
          description: description.trim() || undefined,
          tags: tags.trim() || undefined,
          collectionId,
        }),
      });
      if (res.ok) {
        onAdd();
        onClose();
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="bg-[#141420] border border-glass-border rounded-2xl p-6 w-full max-w-lg space-y-4 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-lg font-semibold text-white">Add Bookmark</h2>
          <button type="button" onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          className="glass-input w-full px-4 py-2.5 text-sm"
          autoFocus
          required
        />

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="glass-input w-full px-4 py-2.5 text-sm"
          required
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optional)"
          rows={2}
          className="glass-input w-full px-4 py-2.5 text-sm resize-none"
        />

        <input
          type="text"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="Tags (comma separated: design, tools, dev)"
          className="glass-input w-full px-4 py-2.5 text-sm"
        />

        <select
          value={collectionId ?? ""}
          onChange={(e) => setCollectionId(e.target.value ? parseInt(e.target.value) : null)}
          className="glass-input w-full px-4 py-2.5 text-sm cursor-pointer"
        >
          <option value="" className="bg-slate-800">No collection</option>
          {collections.map((c) => (
            <option key={c.id} value={c.id} className="bg-slate-800">
              {c.icon} {c.name}
            </option>
          ))}
        </select>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-lg text-sm text-slate-400 border border-glass-border hover:bg-glass transition-all"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!url.trim() || !title.trim() || loading}
            className={cn(
              "flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all",
              "bg-accent hover:bg-accent-hover text-white",
              "disabled:opacity-40 disabled:cursor-not-allowed"
            )}
          >
            {loading ? "Saving..." : "Save Bookmark"}
          </button>
        </div>
      </form>
    </div>
  );
}
