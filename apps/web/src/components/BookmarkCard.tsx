"use client";

import { cn } from "@/lib/cn";
import type { Bookmark } from "@/lib/schema";

interface BookmarkCardProps {
  bookmark: Bookmark;
  onDelete: () => void;
}

export function BookmarkCard({ bookmark, onDelete }: BookmarkCardProps) {
  const tags = bookmark.tags
    ?.split(",")
    .map((t) => t.trim())
    .filter(Boolean) || [];

  let domain = "";
  try {
    domain = new URL(bookmark.url).hostname.replace("www.", "");
  } catch {}

  return (
    <div className="bookmark-card group border border-glass-border rounded-xl p-4 flex gap-4">
      {/* Favicon */}
      <div className="flex-shrink-0 mt-0.5">
        {bookmark.favicon ? (
          <img
            src={bookmark.favicon}
            alt=""
            className="w-8 h-8 rounded-md bg-glass p-1"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        ) : (
          <div className="w-8 h-8 rounded-md bg-glass flex items-center justify-center text-xs text-slate-500">
            🔗
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <a
          href={bookmark.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-slate-200 hover:text-accent transition-colors line-clamp-1"
        >
          {bookmark.title}
        </a>
        <p className="text-xs text-slate-500 mt-0.5 truncate">{domain}</p>
        {bookmark.description && (
          <p className="text-xs text-slate-400 mt-1.5 line-clamp-2">{bookmark.description}</p>
        )}

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-accent/10 text-accent border border-accent/20"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-start gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <a
          href={bookmark.url}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 rounded-lg text-slate-500 hover:text-accent hover:bg-glass transition-all"
          title="Open link"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
        <button
          onClick={onDelete}
          className="p-1.5 rounded-lg text-slate-500 hover:text-danger hover:bg-glass transition-all"
          title="Delete"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
