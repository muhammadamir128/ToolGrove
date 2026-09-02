import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { categories, allTools } from "@/lib/tools-data";
import { blogArticles } from "@/lib/blog-data";

export async function POST() {
  const startTime = Date.now();
  try {
    // 1. Sync categories
    for (let i = 0; i < categories.length; i++) {
      const cat = categories[i];
      await db.category.upsert({
        where: { id: cat.id },
        update: {
          name: cat.name,
          description: cat.description,
          iconName: cat.iconName,
          color: cat.color,
          order: i,
        },
        create: {
          id: cat.id,
          name: cat.name,
          description: cat.description,
          iconName: cat.iconName,
          color: cat.color,
          order: i,
        },
      });
    }

    // 2. Sync all core tools
    for (let i = 0; i < allTools.length; i++) {
      const tool = allTools[i];
      const categoryExists = categories.some((c) => c.id === tool.categoryId);
      const categoryId = categoryExists ? tool.categoryId : categories[0].id;
      const uniqueSlug = `${tool.slug || tool.id}-${i}`;

      await db.tool.upsert({
        where: { id: tool.id },
        update: {
          name: tool.name,
          description: tool.description,
          categoryId,
          tags: [categoryId, tool.toolType || "utility", tool.isNew ? "new" : "popular"],
          popular: !!tool.popular,
          trending: !!tool.isNew || !!tool.popular,
          iconName: tool.iconName,
          viewsCount: tool.views || 2500,
          usesCount: tool.usage || 850,
          rating: tool.rating || 4.8,
        },
        create: {
          id: tool.id,
          name: tool.name,
          slug: uniqueSlug,
          description: tool.description,
          categoryId,
          tags: [categoryId, tool.toolType || "utility", tool.isNew ? "new" : "popular"],
          popular: !!tool.popular,
          trending: !!tool.isNew || !!tool.popular,
          iconName: tool.iconName,
          viewsCount: tool.views || 2500,
          usesCount: tool.usage || 850,
          rating: tool.rating || 4.8,
          reviewsCount: 15,
        },
      });
    }

    // 3. Sync blogs
    for (const article of blogArticles) {
      await db.blogPost.upsert({
        where: { id: article.id },
        update: {
          slug: article.id,
          title: article.title,
          excerpt: article.excerpt,
          content: article.content,
          author: article.author,
          authorRole: "Senior Tech Writer",
          readTime: `${article.readTime} min read`,
          category: article.category,
          tags: article.tags || ["tools", "guide"],
        },
        create: {
          id: article.id,
          slug: article.id,
          title: article.title,
          excerpt: article.excerpt,
          content: article.content,
          author: article.author,
          authorRole: "Senior Tech Writer",
          readTime: `${article.readTime} min read`,
          category: article.category,
          tags: article.tags || ["tools", "guide"],
        },
      });
    }

    // 4. Sample reviews
    const sampleReviewData = [
      { toolId: "calculators-percentage-calculator", authorName: "Zaid Khan", rating: 5, comment: "Lightning fast database and smooth UI!" },
      { toolId: "pdf-tools-pdf-merger", authorName: "Fatima Ali", rating: 5, comment: "Merged 10 documents seamlessly!" },
      { toolId: "developer-tools-json-formatter", authorName: "Bilal Ahmad", rating: 5, comment: "Neon PostgreSQL sync is super fast." },
    ];

    for (const rev of sampleReviewData) {
      const tool = await db.tool.findUnique({ where: { id: rev.toolId } });
      if (tool) {
        await db.review.create({
          data: {
            toolId: rev.toolId,
            authorName: rev.authorName,
            rating: rev.rating,
            comment: rev.comment,
            verified: true,
          },
        });
      }
    }

    // 5. Log sync
    const [cCount, tCount, bCount, rCount] = await Promise.all([
      db.category.count(),
      db.tool.count(),
      db.blogPost.count(),
      db.review.count(),
    ]);

    const total = cCount + tCount + bCount + rCount;

    const log = await db.neonSyncLog.create({
      data: {
        event: "MANUAL_UI_PUSH",
        status: "SUCCESS",
        details: `Successfully synced ${cCount} categories, ${tCount} tools, ${bCount} blogs, ${rCount} reviews to Neon.`,
        recordCount: total,
      },
    });

    const duration = Date.now() - startTime;

    return NextResponse.json({
      success: true,
      durationMs: duration,
      counts: { categories: cCount, tools: tCount, blogs: bCount, reviews: rCount, total },
      log,
    });
  } catch (error: unknown) {
    console.error("Error during Neon sync:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Sync failed" },
      { status: 500 }
    );
  }
}
