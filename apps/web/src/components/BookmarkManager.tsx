"use client";

import { useState, useEffect, useCallback } from "react";
import type { Bookmark, Collection } from "@/lib/schema";
import { Sidebar } from "./Sidebar";
import { BookmarkCard } from "./BookmarkCard";
import { AddBookmarkForm } from "./AddBookmarkForm";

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

export function BookmarkManager() {
  const [mounted, setMounted] = useState(false);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [collections, setCollections] = useState<CollectionWithCount[]>([]);
  const [tags, setTags] = useState<Tag[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCollection, setSelectedCollection] = useState<number | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const fetchBookmarks = useCallback(async () => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (selectedTag) params.set("tag", selectedTag);
    if (selectedCollection) params.set("collectionId", String(selectedCollection));

    const res = await fetch(`/api/bookmarks?${params}`);
    setBookmarks(await res.json());
  }, [search, selectedTag, selectedCollection]);

  const fetchCollections = useCallback(async () => {
    const res = await fetch("/api/collections");
    setCollections(await res.json());
  }, []);

  const fetchTags = useCallback(async () => {
    const res = await fetch("/api/tags");
    setTags(await res.json());
  }, []);

  const refreshAll = useCallback(() => {
    fetchBookmarks();
    fetchCollections();
    fetchTags();
  }, [fetchBookmarks, fetchCollections, fetchTags]);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { if (mounted) refreshAll(); }, [mounted, refreshAll]);

  useEffect(() => {
    const timeout = setTimeout(() => { if (mounted) fetchBookmarks(); }, 300);
    return () => clearTimeout(timeout);
  }, [search, mounted, fetchBookmarks]);

  async function handleDeleteBookmark(id: number) {
    await fetch(`/api/bookmarks/${id}`, { method: "DELETE" });
    refreshAll();
  }

  async function handleAddCollection(name: string, icon: string) {
    await fetch("/api/collections", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, icon }),
    });
    fetchCollections();
  }

  async function handleDeleteCollection(id: number) {
    await fetch(`/api/collections/${id}`, { method: "DELETE" });
    if (selectedCollection === id) setSelectedCollection(null);
    refreshAll();
  }

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const heading = selectedCollection
    ? collections.find((c) => c.id === selectedCollection)?.name || "Collection"
    : selectedTag
      ? `#${selectedTag}`
      : "All Bookmarks";

  return (
    <div className="flex h-screen">
      <Sidebar
        collections={collections}
        tags={tags}
        selectedCollection={selectedCollection}
        selectedTag={selectedTag}
        onSelectCollection={setSelectedCollection}
        onSelectTag={setSelectedTag}
        onAddCollection={handleAddCollection}
        onDeleteCollection={handleDeleteCollection}
        totalBookmarks={bookmarks.length}
      />

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">{heading}</h2>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-accent hover:bg-accent-hover text-white transition-all shadow-lg shadow-accent/10"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Add Bookmark
            </button>
          </div>

          {/* Search */}
          <div className="relative mb-6">
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search bookmarks..."
              className="glass-input w-full pl-10 pr-4 py-2.5 text-sm"
            />
          </div>

          {/* Bookmark list */}
          <div className="space-y-2">
            {bookmarks.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-3xl mb-3">📑</p>
                <p className="text-slate-500 text-sm">
                  {search ? "No bookmarks match your search" : "No bookmarks yet. Add one to get started!"}
                </p>
              </div>
            ) : (
              bookmarks.map((bm) => (
                <BookmarkCard
                  key={bm.id}
                  bookmark={bm}
                  onDelete={() => handleDeleteBookmark(bm.id)}
                />
              ))
            )}
          </div>

          {/* Footer */}
          <div className="mt-12 text-center">
            <p className="text-xs text-slate-700">Built with ♥ by Cipher</p>
          </div>
        </div>
      </main>

      {/* Add form modal */}
      {showAddForm && (
        <AddBookmarkForm
          collections={collections as unknown as Collection[]}
          onAdd={refreshAll}
          onClose={() => setShowAddForm(false)}
        />
      )}
    </div>
  );
}
