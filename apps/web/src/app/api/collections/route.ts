import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { collections, bookmarks } from "@/lib/schema";
import { eq, count, desc } from "drizzle-orm";

export async function GET() {
  const results = await db
    .select({
      id: collections.id,
      name: collections.name,
      icon: collections.icon,
      createdAt: collections.createdAt,
      bookmarkCount: count(bookmarks.id),
    })
    .from(collections)
    .leftJoin(bookmarks, eq(bookmarks.collectionId, collections.id))
    .groupBy(collections.id)
    .orderBy(desc(collections.createdAt));

  return NextResponse.json(results);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, icon } = body;

  if (!name?.trim()) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }

  const result = await db
    .insert(collections)
    .values({
      name: name.trim(),
      icon: icon || "📁",
    })
    .returning();

  return NextResponse.json(result[0], { status: 201 });
}
