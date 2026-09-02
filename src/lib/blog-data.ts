// Blog articles data for ToolsGrove knowledge base

export interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  authorAvatar: string;
  authorColor: string;
  date: string;
  readTime: number;
  tags: string[];
  featured?: boolean;
}

export const blogArticles: BlogArticle[] = [
  {
    id: "pdf-conversion-guide",
    title: "The Complete Guide to PDF Conversion in 2026",
    excerpt:
      "Learn everything about converting PDFs to Word, Excel, images, and back. Tips for preserving formatting, handling scanned documents, and choosing the right tool for the job.",
    content: `# The Complete Guide to PDF Conversion

PDF (Portable Document Format) is the universal standard for sharing documents. But working with PDFs often requires converting them to editable formats. Here's everything you need to know.

## Why Convert PDFs?

PDFs are great for preserving formatting across devices, but they're hard to edit. Converting to Word, Excel, or other formats lets you:

- Edit text and images easily
- Extract data tables for analysis
- Repurpose content for new documents
- Collaborate with team members

## PDF to Word Conversion

When converting PDF to Word, the key challenge is preserving formatting. Our PDF to Word converter handles:

1. **Text formatting** - fonts, sizes, colors, and styles
2. **Tables** - structure and cell content
3. **Images** - positioning and quality
4. **Headers and footers**

## Best Practices

- Always proofread converted documents
- Check complex layouts after conversion
- Use OCR for scanned PDFs
- Keep original PDFs as backup

## Common Issues and Solutions

**Issue**: Text appears as images
**Solution**: Use OCR (Optical Character Recognition) first

**Issue**: Table formatting breaks
**Solution**: Try PDF to Excel instead of PDF to Word for tabular data

**Issue**: Fonts don't match
**Solution**: Embed fonts in the original PDF before conversion`,
    category: "PDF Tools",
    author: "Sarah Mitchell",
    authorAvatar: "SM",
    authorColor: "from-rose-500 to-pink-500",
    date: "2026-08-28",
    readTime: 8,
    tags: ["PDF", "Conversion", "Tutorial"],
    featured: true,
  },
  {
    id: "password-security-guide",
    title: "10 Password Security Best Practices Everyone Should Know",
    excerpt:
      "Weak passwords are the #1 cause of data breaches. Learn how to create strong passwords, use password managers, and protect your online accounts effectively.",
    content: `# Password Security Best Practices

In 2026, password security is more important than ever. Here are 10 essential practices.

## 1. Use Long Passwords

Length beats complexity. A 16-character password is exponentially harder to crack than an 8-character one. Use our Password Generator to create strong passwords.

## 2. Never Reuse Passwords

If one site gets breached, attackers will try those credentials everywhere. Use unique passwords for each account.

## 3. Use a Password Manager

Password managers generate and store strong passwords for you. You only need to remember one master password.

## 4. Enable Two-Factor Authentication

2FA adds a second layer of security. Even if your password is stolen, attackers can't access your account.

## 5. Avoid Personal Information

Never use names, birthdays, or common words in passwords.

## 6. Check for Breaches

Use Have I Been Pwned to check if your email appears in known breaches.

## 7. Use Passphrases

"correct-horse-battery-staple" is stronger and easier to remember than "Tr0ub4dour&3".

## 8. Change Compromised Passwords Immediately

Don't wait if you hear about a breach. Change affected passwords right away.

## 9. Be Wary of Phishing

No password is strong enough if you give it to a phishing site. Always check URLs.

## 10. Use Hash Verification

When sharing files, verify SHA-256 hashes to ensure integrity.`,
    category: "Security",
    author: "James Carter",
    authorAvatar: "JC",
    authorColor: "from-amber-500 to-orange-500",
    date: "2026-08-25",
    readTime: 6,
    tags: ["Security", "Passwords", "Privacy"],
    featured: true,
  },
  {
    id: "seo-tools-guide",
    title: "How to Use SEO Tools to Boost Your Website Ranking",
    excerpt:
      "Discover how meta tags, keyword density, and sitemaps affect your search rankings. A practical guide to using free SEO tools effectively.",
    content: `# SEO Tools Guide

Search Engine Optimization (SEO) helps your website rank higher in search results. Here's how to use free SEO tools.

## Meta Tags Matter

Meta tags tell search engines what your page is about. Use our Meta Tag Generator to create:

- **Title tags** (50-60 characters)
- **Meta descriptions** (150-160 characters)
- **Open Graph tags** for social sharing

## Keyword Density

Aim for 1-2% keyword density. Too low and search engines won't know your topic; too high and you'll be penalized for keyword stuffing.

Use our Keyword Density Checker to analyze your content.

## XML Sitemaps

Sitemaps help search engines discover all your pages. Generate one with our Sitemap Generator and submit it to Google Search Console.

## Robots.txt

Control what search engines can crawl with a robots.txt file. Use our Robots.txt Generator.

## Check HTTP Status

Broken links hurt SEO. Use our HTTP Status Checker to find 404 errors and fix them.

## URL Structure

Clean, descriptive URLs rank better. Use our Slug Generator to create SEO-friendly URLs.`,
    category: "Web & SEO",
    author: "Liu Wei",
    authorAvatar: "LW",
    authorColor: "from-sky-500 to-blue-500",
    date: "2026-08-22",
    readTime: 7,
    tags: ["SEO", "Marketing", "Web"],
  },
  {
    id: "json-formatting-guide",
    title: "JSON Formatting: Tips for Clean and Readable Code",
    excerpt:
      "JSON is everywhere in modern web development. Learn best practices for formatting, validating, and debugging JSON data in your applications.",
    content: `# JSON Formatting Best Practices

JSON (JavaScript Object Notation) is the backbone of modern APIs. Here's how to work with it effectively.

## Why Formatting Matters

Properly formatted JSON is:
- Easier to read and debug
- Simpler to maintain
- Less prone to errors

## Use Consistent Indentation

Choose 2 or 4 spaces and stick with it. Our JSON Formatter supports both.

## Validate Before Using

Always validate JSON before parsing it in your code. Our JSON Validator catches syntax errors instantly.

## Common JSON Mistakes

1. **Trailing commas** - not allowed in JSON
2. **Single quotes** - JSON requires double quotes
3. **Comments** - not supported in standard JSON
4. **Unquoted keys** - keys must be in double quotes

## Converting Between Formats

- **JSON to XML** - for legacy systems
- **JSON to CSV** - for spreadsheets
- **CSV to JSON** - for data import

## Working with APIs

When debugging API responses, format the JSON to understand the structure. Use our JWT Decoder to inspect authentication tokens.`,
    category: "Developer",
    author: "Ahmed Hassan",
    authorAvatar: "AH",
    authorColor: "from-emerald-500 to-teal-500",
    date: "2026-08-20",
    readTime: 5,
    tags: ["JSON", "Development", "API"],
  },
  {
    id: "image-optimization-guide",
    title: "Image Optimization: Make Your Website Load Faster",
    excerpt:
      "Large images slow down your website. Learn how to compress, resize, and convert images to boost page speed and improve user experience.",
    content: `# Image Optimization Guide

Images often account for 50%+ of a webpage's size. Optimizing them dramatically improves load times.

## Why Optimize Images?

- Faster page loads = better UX
- Improved SEO rankings (Google uses Core Web Vitals)
- Reduced bandwidth costs
- Better mobile experience

## Choose the Right Format

- **JPEG** - photos and complex images
- **PNG** - graphics with transparency
- **WebP** - modern format, 25-35% smaller than PNG/JPEG

## Compression

Use our Image Compressor to reduce file size without visible quality loss. Aim for:
- Photos: 60-80% quality
- Graphics: 80-100% quality

## Resize for the Web

Don't upload 4000px images for a 400px display area. Use our Image Resizer.

## Lazy Loading

Set loading="lazy" on images below the fold to defer loading.

## Convert Formats

Use our Image Format Converter to switch between PNG, JPEG, and WebP.`,
    category: "Image Tools",
    author: "Priya Sharma",
    authorAvatar: "PS",
    authorColor: "from-violet-500 to-purple-500",
    date: "2026-08-18",
    readTime: 6,
    tags: ["Images", "Performance", "Web"],
  },
  {
    id: "financial-calculators-guide",
    title: "Understanding Compound Interest: Grow Your Wealth",
    excerpt:
      "Compound interest is the eighth wonder of the world. Learn how it works and use our calculators to plan your financial future.",
    content: `# Understanding Compound Interest

Albert Einstein reportedly called compound interest "the eighth wonder of the world." Here's why.

## What is Compound Interest?

Compound interest is interest earned on both your initial investment AND on the interest you've already earned. It creates exponential growth.

## The Formula

A = P(1 + r/n)^(nt)

- A = Final amount
- P = Principal (initial investment)
- r = Annual interest rate (decimal)
- n = Times compounded per year
- t = Years

## Example

Invest $10,000 at 7% for 30 years:
- Simple interest: $31,000
- Compound interest (monthly): $81,433

That's a $50,000+ difference!

## Use Our Calculator

Our Compound Interest Calculator shows:
- Final amount
- Total interest earned
- Year-by-year growth breakdown

## Tips for Maximizing Growth

1. Start early - time is your biggest ally
2. Invest consistently
3. Reinvest dividends
4. Minimize fees
5. Use tax-advantaged accounts

## Related Calculators

- Simple Interest Calculator
- EMI Calculator (for loans)
- ROI Calculator
- Retirement planning tools`,
    category: "Finance",
    author: "Maria Garcia",
    authorAvatar: "MG",
    authorColor: "from-cyan-500 to-teal-500",
    date: "2026-08-15",
    readTime: 7,
    tags: ["Finance", "Investing", "Calculator"],
  },
];

export function getArticleById(id: string): BlogArticle | undefined {
  return blogArticles.find((a) => a.id === id);
}

export function getFeaturedArticles(): BlogArticle[] {
  return blogArticles.filter((a) => a.featured);
}

export function getRecentArticles(limit = 6): BlogArticle[] {
  return [...blogArticles]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}
