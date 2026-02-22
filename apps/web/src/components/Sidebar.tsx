"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

interface CollectionWithCount {
  id: number;
  name: string;
  icon: string | null;
  bookmarkCount: number;
}

interface Tag {
  name: string;
  count: number;
}

interface SidebarProps {
  collections: CollectionWithCount[];
  tags: Tag[];
  selectedCollection: number | null;
  selectedTag: string | null;
  onSelectCollection: (id: number | null) => void;
  onSelectTag: (tag: string | null) => void;
  onAddCollection: (name: string, icon: string) => void;
  onDeleteCollection: (id: number) => void;
  totalBookmarks: number;
}

export function Sidebar({
  collections,
  tags,
  selectedCollection,
  selectedTag,
  onSelectCollection,
  onSelectTag,
  onAddCollection,
  onDeleteCollection,
  totalBookmarks,
}: SidebarProps) {
  const [showNewCollection, setShowNewCollection] = useState(false);
  const [newName, setNewName] = useState("");
  const [newIcon, setNewIcon] = useState("📁");

  function handleCreateCollection(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim()) return;
    onAddCollection(newName.trim(), newIcon);
    setNewName("");
    setNewIcon("📁");
    setShowNewCollection(false);
  }

  return (
    <aside className="w-64 flex-shrink-0 border-r border-glass-border h-screen sticky top-0 overflow-y-auto p-4 space-y-6">
      {/* Logo */}
      <div className="px-2">
        <h1 className="text-lg font-bold text-white tracking-tight">📑 Bookmarks</h1>
      </div>

      {/* All bookmarks */}
      <div>
        <button
          onClick={() => { onSelectCollection(null); onSelectTag(null); }}
          className={cn(
            "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all",
            !selectedCollection && !selectedTag
              ? "bg-glass-strong text-white"
              : "text-slate-400 hover:text-white hover:bg-glass"
          )}
        >
          <span>🌐 All Bookmarks</span>
          <span className="text-xs text-slate-500">{totalBookmarks}</span>
        </button>
      </div>

      {/* Collections */}
      <div>
        <div className="flex items-center justify-between px-3 mb-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Collections</span>
          <button
            onClick={() => setShowNewCollection(!showNewCollection)}
            className="text-slate-500 hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>

        {showNewCollection && (
          <form onSubmit={handleCreateCollection} className="px-2 mb-2 flex gap-2">
            <input
              value={newIcon}
              onChange={(e) => setNewIcon(e.target.value)}
              className="glass-input w-10 px-2 py-1.5 text-center text-sm"
              maxLength={2}
            />
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Name..."
              className="glass-input flex-1 px-3 py-1.5 text-sm"
              autoFocus
            />
          </form>
        )}

        <div className="space-y-0.5">
          {collections.map((c) => (
            <div key={c.id} className="group flex items-center">
              <button
                onClick={() => { onSelectCollection(c.id); onSelectTag(null); }}
                className={cn(
                  "flex-1 flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all",
                  selectedCollection === c.id
                    ? "bg-glass-strong text-white"
                    : "text-slate-400 hover:text-white hover:bg-glass"
                )}
              >
                <span>{c.icon} {c.name}</span>
                <span className="text-xs text-slate-500">{c.bookmarkCount}</span>
              </button>
              <button
                onClick={() => onDeleteCollection(c.id)}
                className="opacity-0 group-hover:opacity-100 p-1 text-slate-600 hover:text-danger transition-all mr-1"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
          {collections.length === 0 && (
            <p className="px-3 text-xs text-slate-600 italic">No collections yet</p>
          )}
        </div>
      </div>

      {/* Tags */}
      <div>
        <span className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Tags</span>
        <div className="flex flex-wrap gap-1.5 mt-2 px-2">
          {tags.map((tag) => (
            <button
              key={tag.name}
              onClick={() => {
                onSelectTag(selectedTag === tag.name ? null : tag.name);
                onSelectCollection(null);
              }}
              className={cn(
                "px-2.5 py-1 rounded-md text-xs transition-all border",
                selectedTag === tag.name
                  ? "bg-accent/20 text-accent border-accent/30"
                  : "bg-glass text-slate-400 border-glass-border hover:text-white hover:border-white/20"
              )}
            >
              {tag.name}
              <span className="ml-1 text-[10px] opacity-60">{tag.count}</span>
            </button>
          ))}
          {tags.length === 0 && (
            <p className="text-xs text-slate-600 italic">No tags yet</p>
          )}
        </div>
      </div>
    </aside>
  );
}
