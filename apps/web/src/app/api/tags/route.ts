import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { bookmarks } from "@/lib/schema";

export async function GET() {
  const results = await db.select({ tags: bookmarks.tags }).from(bookmarks);

  // Aggregate all tags with counts
  const tagMap = new Map<string, number>();
  for (const row of results) {
    if (!row.tags) continue;
    const tags = row.tags
      .split(",")
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);
    for (const tag of tags) {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
    }
  }

  const tags = Array.from(tagMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  return NextResponse.json(tags);
}
