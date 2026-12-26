import { PrismaClient } from "@prisma/client";
import { categories, allTools } from "../src/lib/tools-data";
import { blogArticles } from "../src/lib/blog-data";

const prisma = new PrismaClient();

// Copies the catalogue and blog into the database. Users and reviews are never seeded:
// they only come from real visitors, and the admin is defined by environment variables.
async function main() {
  console.log(`Seeding ${categories.length} categories...`);
  for (const [order, { id, name, description, iconName, color }] of categories.entries()) {
    const data = { name, description, iconName, color, order };
    await prisma.category.upsert({ where: { id }, update: data, create: { id, ...data } });
  }

  console.log(`Seeding ${allTools.length} tools...`);
  for (const tool of allTools) {
    const data = {
      name: tool.name,
      description: tool.description,
      categoryId: tool.categoryId,
      tags: [tool.categoryId, tool.toolType],
      popular: Boolean(tool.popular),
      iconName: tool.iconName,
    };
    await prisma.tool.upsert({
      where: { id: tool.id },
      update: data,
      create: { id: tool.id, slug: tool.id, rating: 0, ...data },
    });
  }

  console.log(`Seeding ${blogArticles.length} blog articles...`);
  for (const article of blogArticles) {
    const data = {
      slug: article.id,
      title: article.title,
      excerpt: article.excerpt,
      content: article.content,
      author: article.author,
      readTime: `${article.readTime} min read`,
      category: article.category,
      tags: article.tags || ["tools", "guide"],
    };
    await prisma.blogPost.upsert({ where: { id: article.id }, update: data, create: { id: article.id, ...data } });
  }

  console.log("Done.");
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
