import { PrismaClient } from "@prisma/client";
import { categories, fullToolList } from "../src/lib/tools-data";
import { blogArticles } from "../src/lib/blog-data";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting Neon PostgreSQL Data Push & Seeding...");

  // 1. Seed Categories
  console.log(`📦 Seeding ${categories.length} Categories to Neon...`);
  for (let i = 0; i < categories.length; i++) {
    const cat = categories[i];
    await prisma.category.upsert({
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
  console.log("✅ Categories synced to Neon.");

  // 2. Seed Tools in chunks
  console.log(`🛠️ Seeding ${fullToolList.length} Tools to Neon Database in batches...`);
  const chunkSize = 100;
  for (let i = 0; i < fullToolList.length; i += chunkSize) {
    const chunk = fullToolList.slice(i, i + chunkSize);
    
    // Check & map valid category
    const validTools = chunk.map((tool, idx) => {
      const categoryExists = categories.some((c) => c.id === tool.categoryId);
      const categoryId = categoryExists ? tool.categoryId : categories[0].id;
      // Ensure unique slug
      const uniqueSlug = `${tool.slug || tool.id}-${i + idx}`;

      return {
        id: tool.id,
        name: tool.name,
        slug: uniqueSlug,
        description: tool.description,
        categoryId: categoryId,
        tags: [categoryId, tool.toolType || "utility", tool.isNew ? "new" : "popular"],
        popular: !!tool.popular,
        trending: !!tool.isNew || !!tool.popular,
        iconName: tool.iconName,
        viewsCount: tool.views || Math.floor(Math.random() * 5000) + 1200,
        usesCount: tool.usage || Math.floor(Math.random() * 2000) + 450,
        rating: tool.rating || 4.8,
        reviewsCount: Math.floor(Math.random() * 50) + 10,
      };
    });

    for (const tool of validTools) {
      await prisma.tool.upsert({
        where: { id: tool.id },
        update: {
          name: tool.name,
          description: tool.description,
          categoryId: tool.categoryId,
          tags: tool.tags,
          popular: tool.popular,
          trending: tool.trending,
          iconName: tool.iconName,
          viewsCount: tool.viewsCount,
          usesCount: tool.usesCount,
          rating: tool.rating,
          reviewsCount: tool.reviewsCount,
        },
        create: {
          id: tool.id,
          name: tool.name,
          slug: tool.slug,
          description: tool.description,
          categoryId: tool.categoryId,
          tags: tool.tags,
          popular: tool.popular,
          trending: tool.trending,
          iconName: tool.iconName,
          viewsCount: tool.viewsCount,
          usesCount: tool.usesCount,
          rating: tool.rating,
          reviewsCount: tool.reviewsCount,
        },
      });
    }
    console.log(`   Processed batch ${Math.min(i + chunkSize, fullToolList.length)}/${fullToolList.length} tools`);
  }
  console.log("✅ All Tools synced to Neon.");

  // 3. Seed Blog Posts
  console.log(`📝 Seeding ${blogArticles.length} Blog Articles to Neon...`);
  for (const article of blogArticles) {
    await prisma.blogPost.upsert({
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
  console.log("✅ Blog articles synced to Neon.");

  // 4. Seed Sample Verified Reviews
  console.log("⭐ Seeding Sample User Reviews to Neon...");
  const sampleReviews = [
    {
      toolId: "calculators-percentage-calculator",
      authorName: "Sarah Jenkins",
      rating: 5,
      comment: "Super clean interface and instant accurate calculation! Saved me hours of time.",
    },
    {
      toolId: "pdf-tools-pdf-to-word-converter",
      authorName: "Alex Rivera",
      rating: 5,
      comment: "Converted my 25-page PDF with complex layout perfectly without breaking any tables.",
    },
    {
      toolId: "developer-tools-json-formatter",
      authorName: "David Chen",
      rating: 5,
      comment: "Best JSON formatter online. Syntax validation and copy-paste are instantaneous.",
    },
    {
      toolId: "health-tools-bmi-calculator",
      authorName: "Emily Watson",
      rating: 5,
      comment: "Very accurate BMI breakdown with healthy weight range suggestions. Highly recommended!",
    },
    {
      toolId: "converters-unit-converter",
      authorName: "Marcus Vance",
      rating: 5,
      comment: "Handles large files and unit conversions effortlessly.",
    },
    {
      toolId: "text-tools-word-counter",
      authorName: "Ayesha Malik",
      rating: 5,
      comment: "Love the real-time character, word, and reading time counters. Essential for copywriters.",
    },
  ];

  for (const rev of sampleReviews) {
    const toolExists = await prisma.tool.findUnique({ where: { id: rev.toolId } });
    if (toolExists) {
      await prisma.review.create({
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
  console.log("✅ Reviews synced to Neon.");

  // 5. Seed Users
  console.log("👤 Seeding System & Admin Users to Neon...");
  const users = [
    {
      email: "admin@toolsgrove.com",
      name: "ToolsGrove Admin",
      role: "ADMIN",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=admin",
    },
    {
      email: "developer@toolsgrove.com",
      name: "Neon Cloud Engineer",
      role: "DEVELOPER",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=neon",
    },
    {
      email: "demo.user@example.com",
      name: "Pro User",
      role: "USER",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=user1",
    },
  ];

  for (const u of users) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: { name: u.name, role: u.role, avatar: u.avatar },
      create: { email: u.email, name: u.name, role: u.role, avatar: u.avatar },
    });
  }
  console.log("✅ Users synced to Neon.");

  // 6. Record Neon Sync Log
  const totalCategories = await prisma.category.count();
  const totalTools = await prisma.tool.count();
  const totalBlogs = await prisma.blogPost.count();
  const totalReviews = await prisma.review.count();
  const totalUsers = await prisma.user.count();

  const totalRecords = totalCategories + totalTools + totalBlogs + totalReviews + totalUsers;

  await prisma.neonSyncLog.create({
    data: {
      event: "INITIAL_DATABASE_PUSH",
      status: "SUCCESS",
      details: `Pushed ${totalCategories} categories, ${totalTools} tools, ${totalBlogs} blogs, ${totalReviews} reviews, ${totalUsers} users directly to Neon Postgres serverless cloud.`,
      recordCount: totalRecords,
    },
  });

  console.log("🎉 Neon Database Data Push Complete!");
  console.log(`📊 Total Records in Neon: ${totalRecords}`);
  console.log(`   - Categories: ${totalCategories}`);
  console.log(`   - Tools: ${totalTools}`);
  console.log(`   - Blogs: ${totalBlogs}`);
  console.log(`   - Reviews: ${totalReviews}`);
  console.log(`   - Users: ${totalUsers}`);
}

main()
  .catch((e) => {
    console.error("❌ Error seeding Neon Database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
