// ToolsGrove tool catalogue.
// Only list a tool here once it has an implementation in components/tools/implementations.

export interface Tool {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  description: string;
  iconName: string;
  toolType: string; // identifies which implementation to render
  popular?: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconName: string;
  color: string; // tailwind gradient classes
  accent: string;
}

export const categories: Category[] = [
  {
    id: "calculators",
    name: "Calculators",
    slug: "calculators",
    description: "Everyday calculation tools",
    iconName: "Calculator",
    color: "from-emerald-500 to-teal-500",
    accent: "emerald",
  },
  {
    id: "pdf-tools",
    name: "PDF Tools",
    slug: "pdf-tools",
    description: "Convert, edit & manage PDFs",
    iconName: "FileText",
    color: "from-rose-500 to-pink-500",
    accent: "rose",
  },
  {
    id: "converters",
    name: "Converters",
    slug: "converters",
    description: "File & unit conversion tools",
    iconName: "Repeat",
    color: "from-violet-500 to-purple-500",
    accent: "violet",
  },
  {
    id: "text-tools",
    name: "Text Utilities",
    slug: "text-tools",
    description: "Process & transform text",
    iconName: "Type",
    color: "from-sky-500 to-blue-500",
    accent: "sky",
  },
  {
    id: "web-seo-tools",
    name: "Web & SEO",
    slug: "web-seo-tools",
    description: "Website optimization tools",
    iconName: "Globe",
    color: "from-amber-500 to-orange-500",
    accent: "amber",
  },
  {
    id: "developer-tools",
    name: "Developer Tools",
    slug: "developer-tools",
    description: "Code & dev utilities",
    iconName: "Code2",
    color: "from-indigo-500 to-blue-600",
    accent: "indigo",
  },
  {
    id: "finance-tools",
    name: "Finance & Business",
    slug: "finance-tools",
    description: "Financial calculators",
    iconName: "DollarSign",
    color: "from-green-500 to-emerald-500",
    accent: "green",
  },
  {
    id: "health-tools",
    name: "Health & Fitness",
    slug: "health-tools",
    description: "Wellness calculators",
    iconName: "HeartPulse",
    color: "from-red-500 to-rose-500",
    accent: "red",
  },
  {
    id: "education-tools",
    name: "Education",
    slug: "education-tools",
    description: "Academic calculation tools",
    iconName: "GraduationCap",
    color: "from-cyan-500 to-teal-500",
    accent: "cyan",
  },
  {
    id: "generators",
    name: "Generators",
    slug: "generators",
    description: "Random data generators",
    iconName: "Sparkles",
    color: "from-fuchsia-500 to-pink-500",
    accent: "fuchsia",
  },
  {
    id: "date-time-tools",
    name: "Date & Time",
    slug: "date-time-tools",
    description: "Date and time utilities",
    iconName: "Clock",
    color: "from-teal-500 to-cyan-500",
    accent: "teal",
  },
  {
    id: "image-tools",
    name: "Image Tools",
    slug: "image-tools",
    description: "Image processing tools",
    iconName: "Image",
    color: "from-purple-500 to-violet-500",
    accent: "purple",
  },
  {
    id: "security-tools",
    name: "Security & Crypto",
    slug: "security-tools",
    description: "Hashing & encryption tools",
    iconName: "ShieldCheck",
    color: "from-slate-600 to-gray-700",
    accent: "slate",
  },
  {
    id: "data-tools",
    name: "Data & Analysis",
    slug: "data-tools",
    description: "Data processing tools",
    iconName: "BarChart3",
    color: "from-blue-500 to-indigo-500",
    accent: "blue",
  },
  {
    id: "misc-tools",
    name: "Miscellaneous",
    slug: "misc-tools",
    description: "Various utility tools",
    iconName: "Wrench",
    color: "from-orange-500 to-amber-500",
    accent: "orange",
  },
];

// Helper to generate tool entries
function makeTool(
  name: string,
  categoryId: string,
  opts: Pick<Tool, "toolType"> & Partial<Tool>
): Tool {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return {
    id: `${categoryId}-${slug}`,
    name,
    slug,
    categoryId,
    description: opts.description || `${name} - free online tool`,
    iconName: opts.iconName || "Wrench",
    toolType: opts.toolType,
    popular: opts.popular,
  };
}

// ===== CALCULATORS =====
const calculatorsTools: Tool[] = [
  makeTool("Basic Calculator", "calculators", { description: "Simple arithmetic calculator", iconName: "Calculator", toolType: "basic-calculator", popular: true }),
  makeTool("Scientific Calculator", "calculators", { description: "Advanced math & trigonometry", iconName: "FunctionSquare", toolType: "scientific-calculator", popular: true }),
  makeTool("Percentage Calculator", "calculators", { description: "Calculate percentages easily", iconName: "Percent", toolType: "percentage-calculator", popular: true }),
  makeTool("Compound Interest Calculator", "calculators", { description: "Calculate compound interest growth", iconName: "TrendingUp", toolType: "compound-interest", popular: true }),
  makeTool("Simple Interest Calculator", "calculators", { description: "Compute simple interest", iconName: "Banknote", toolType: "simple-interest" }),
  makeTool("EMI Calculator", "calculators", { description: "Loan EMI calculator", iconName: "CreditCard", toolType: "emi-calculator", popular: true }),
  makeTool("Loan Calculator", "calculators", { description: "Calculate loan payments", iconName: "Landmark", toolType: "loan-calculator" }),
  makeTool("Unit Converter", "calculators", { description: "Convert between units", iconName: "Ruler", toolType: "unit-converter", popular: true }),
  makeTool("Temperature Converter", "calculators", { description: "°C, °F, K converter", iconName: "Thermometer", toolType: "temperature-converter" }),
  makeTool("Age Calculator", "calculators", { description: "Calculate age from birthdate", iconName: "Cake", toolType: "age-calculator", popular: true }),
  makeTool("BMI Calculator", "calculators", { description: "Body Mass Index calculator", iconName: "Scale", toolType: "bmi-calculator", popular: true }),
  makeTool("Calorie Calculator", "calculators", { description: "Daily calorie needs", iconName: "Flame", toolType: "calorie-calculator" }),
  makeTool("Discount Calculator", "calculators", { description: "Sale discount calculator", iconName: "Tag", toolType: "discount-calculator" }),
  makeTool("GPA Calculator", "calculators", { description: "Grade point average", iconName: "GraduationCap", toolType: "gpa-calculator" }),
];

// ===== PDF TOOLS =====
const pdfTools: Tool[] = [
  makeTool("Image to PDF Converter", "pdf-tools", { description: "Combine images to PDF", iconName: "Images", toolType: "image-to-pdf" }),
  makeTool("PDF Merger", "pdf-tools", { description: "Merge multiple PDFs", iconName: "Combine", toolType: "pdf-merger", popular: true }),
  makeTool("PDF Splitter", "pdf-tools", { description: "Split PDF into pages", iconName: "Scissors", toolType: "pdf-splitter" }),
  makeTool("PDF Rotator", "pdf-tools", { description: "Rotate PDF pages", iconName: "RotateCw", toolType: "pdf-rotator" }),
  makeTool("PDF Watermark", "pdf-tools", { description: "Add watermark to PDF", iconName: "Stamp", toolType: "pdf-watermark" }),
  makeTool("PDF Cropper", "pdf-tools", { description: "Crop PDF margins", iconName: "Crop", toolType: "pdf-cropper" }),
  makeTool("Extract PDF Pages", "pdf-tools", { description: "Extract specific pages", iconName: "FileOutput", toolType: "pdf-extractor" }),
];

// ===== CONVERTERS =====
const convertersTools: Tool[] = [
  makeTool("PNG to JPG Converter", "converters", { description: "Convert PNG to JPG", iconName: "Image", toolType: "image-format-converter" }),
  makeTool("JPG to PNG Converter", "converters", { description: "Convert JPG to PNG", iconName: "Image", toolType: "image-format-converter" }),
  makeTool("JSON to XML", "converters", { description: "Convert JSON to XML", iconName: "Braces", toolType: "json-to-xml", popular: true }),
  makeTool("XML to JSON", "converters", { description: "Convert XML to JSON", iconName: "Code2", toolType: "xml-to-json" }),
  makeTool("JSON to CSV", "converters", { description: "Convert JSON to CSV", iconName: "FileSpreadsheet", toolType: "json-to-csv" }),
  makeTool("CSV to JSON", "converters", { description: "Convert CSV to JSON", iconName: "FileSpreadsheet", toolType: "csv-to-json" }),
  makeTool("Number Base Converter", "converters", { description: "Binary, Decimal, Hex, Octal", iconName: "Binary", toolType: "base-converter", popular: true }),
  makeTool("Text to Binary", "converters", { description: "Convert text to binary", iconName: "Binary", toolType: "text-to-binary" }),
  makeTool("ASCII Converter", "converters", { description: "ASCII to text converter", iconName: "Type", toolType: "ascii-converter" }),
  makeTool("Base64 Converter", "converters", { description: "Encode/decode Base64", iconName: "FileCode2", toolType: "base64-converter", popular: true }),
  makeTool("URL Encoder/Decoder", "converters", { description: "Encode/decode URLs", iconName: "Link2", toolType: "url-encoder" }),
  makeTool("HTML Entity Encoder", "converters", { description: "Encode HTML entities", iconName: "Code2", toolType: "html-encoder" }),
  makeTool("Color Code Converter", "converters", { description: "Hex, RGB, HSL converter", iconName: "Palette", toolType: "color-converter", popular: true }),
  makeTool("Markdown to HTML", "converters", { description: "Convert MD to HTML", iconName: "FileCode", toolType: "markdown-to-html" }),
];

// ===== TEXT TOOLS =====
const textTools: Tool[] = [
  makeTool("Word Counter", "text-tools", { description: "Count words & characters", iconName: "Type", toolType: "word-counter", popular: true }),
  makeTool("Character Counter", "text-tools", { description: "Count characters in text", iconName: "Hash", toolType: "word-counter" }),
  makeTool("Line Counter", "text-tools", { description: "Count lines of text", iconName: "AlignLeft", toolType: "word-counter" }),
  makeTool("Sentence Counter", "text-tools", { description: "Count sentences", iconName: "Quote", toolType: "word-counter" }),
  makeTool("Paragraph Counter", "text-tools", { description: "Count paragraphs", iconName: "Pilcrow", toolType: "word-counter" }),
  makeTool("Reading Time Estimator", "text-tools", { description: "Estimate reading time", iconName: "BookOpen", toolType: "word-counter" }),
  makeTool("Text to Uppercase", "text-tools", { description: "Convert to UPPER CASE", iconName: "ArrowUp", toolType: "case-converter" }),
  makeTool("Text to Lowercase", "text-tools", { description: "Convert to lower case", iconName: "ArrowDown", toolType: "case-converter" }),
  makeTool("Capitalize Text", "text-tools", { description: "Capitalize each word", iconName: "CaseUpper", toolType: "case-converter" }),
  makeTool("Reverse Text", "text-tools", { description: "Reverse text string", iconName: "FlipHorizontal2", toolType: "case-converter" }),
  makeTool("Remove Duplicate Lines", "text-tools", { description: "Remove duplicate lines", iconName: "CopyMinus", toolType: "case-converter" }),
  makeTool("Remove Extra Spaces", "text-tools", { description: "Clean whitespace", iconName: "Space", toolType: "case-converter" }),
  makeTool("Sort Lines", "text-tools", { description: "Sort lines alphabetically", iconName: "ArrowDownAZ", toolType: "case-converter" }),
  makeTool("Lorem Ipsum Generator", "text-tools", { description: "Generate placeholder text", iconName: "AlignLeft", toolType: "lorem-ipsum", popular: true }),
  makeTool("Find & Replace", "text-tools", { description: "Find and replace text", iconName: "Replace", toolType: "case-converter" }),
  makeTool("Extract Emails", "text-tools", { description: "Extract email addresses", iconName: "Mail", toolType: "case-converter" }),
  makeTool("Extract URLs", "text-tools", { description: "Extract URLs from text", iconName: "Link", toolType: "case-converter" }),
  makeTool("Extract Numbers", "text-tools", { description: "Extract numbers from text", iconName: "Hash", toolType: "case-converter" }),
  makeTool("ROT13 Decoder", "text-tools", { description: "ROT13 cipher decoder", iconName: "KeyRound", toolType: "case-converter" }),
  makeTool("Caesar Cipher", "text-tools", { description: "Caesar cipher tool", iconName: "KeyRound", toolType: "case-converter" }),
];

// ===== WEB & SEO =====
const webSeoTools: Tool[] = [
  makeTool("Meta Tag Generator", "web-seo-tools", { description: "Generate meta tags", iconName: "Tag", toolType: "meta-tag-generator" }),
  makeTool("Keyword Density Checker", "web-seo-tools", { description: "Check keyword density", iconName: "Search", toolType: "keyword-density" }),
  makeTool("Robots.txt Generator", "web-seo-tools", { description: "Generate robots.txt", iconName: "Bot", toolType: "robots-generator" }),
  makeTool("HTTP Status Code Checker", "web-seo-tools", { description: "Check HTTP status", iconName: "Globe", toolType: "http-status" }),
  makeTool("QR Code Generator", "web-seo-tools", { description: "Generate QR codes", iconName: "QrCode", toolType: "qr-generator", popular: true }),
  makeTool("Password Generator", "web-seo-tools", { description: "Strong password generator", iconName: "KeyRound", toolType: "password-generator", popular: true }),
  makeTool("Slug Generator", "web-seo-tools", { description: "URL slug generator", iconName: "Link2", toolType: "slug-generator" }),
  makeTool("Email Validator", "web-seo-tools", { description: "Validate email format", iconName: "MailCheck", toolType: "email-validator" }),
  makeTool("UTM Link Builder", "web-seo-tools", { description: "Build UTM links", iconName: "Link", toolType: "utm-builder" }),
];

// ===== DEVELOPER TOOLS =====
const developerTools: Tool[] = [
  makeTool("JSON Formatter", "developer-tools", { description: "Format & beautify JSON", iconName: "Braces", toolType: "json-formatter", popular: true }),
  makeTool("JSON Validator", "developer-tools", { description: "Validate JSON syntax", iconName: "CheckCircle2", toolType: "json-formatter" }),
  makeTool("MD5 Hash Generator", "developer-tools", { description: "Generate MD5 hash", iconName: "Hash", toolType: "hash-generator", popular: true }),
  makeTool("SHA1 Hash Generator", "developer-tools", { description: "Generate SHA1 hash", iconName: "Hash", toolType: "hash-generator" }),
  makeTool("SHA256 Hash Generator", "developer-tools", { description: "Generate SHA256 hash", iconName: "Hash", toolType: "hash-generator", popular: true }),
  makeTool("JWT Decoder", "developer-tools", { description: "Decode JWT tokens", iconName: "KeyRound", toolType: "jwt-decoder", popular: true }),
  makeTool("Regex Tester", "developer-tools", { description: "Test regular expressions", iconName: "Regex", toolType: "regex-tester", popular: true }),
  makeTool("CSS Gradient Generator", "developer-tools", { description: "Create CSS gradients", iconName: "Palette", toolType: "gradient-generator" }),
  makeTool("Color Picker", "developer-tools", { description: "Pick & convert colors", iconName: "Pipette", toolType: "color-converter" }),
  makeTool("UUID Generator", "developer-tools", { description: "Generate UUIDs/GUIDs", iconName: "Fingerprint", toolType: "uuid-generator", popular: true }),
  makeTool("HTML Boilerplate Generator", "developer-tools", { description: "Generate HTML5 template", iconName: "FileCode", toolType: "html-boilerplate" }),
  makeTool("CSS Box Shadow Generator", "developer-tools", { description: "Create box shadows", iconName: "Square", toolType: "shadow-generator" }),
  makeTool("Pixel to Em Converter", "developer-tools", { description: "Convert px to em", iconName: "Ruler", toolType: "px-em" }),
  makeTool("Markdown Preview", "developer-tools", { description: "Preview markdown live", iconName: "Eye", toolType: "markdown-to-html" }),
  makeTool("Cron Expression Generator", "developer-tools", { description: "Build cron schedules", iconName: "Clock", toolType: "cron-generator" }),
  makeTool("Hex to RGB Converter", "developer-tools", { description: "Convert hex to RGB", iconName: "Palette", toolType: "color-converter" }),
];

// ===== FINANCE & BUSINESS =====
const financeTools: Tool[] = [
  makeTool("VAT Calculator", "finance-tools", { description: "Calculate VAT amounts", iconName: "ReceiptText", toolType: "vat-calculator" }),
  makeTool("Profit & Loss Calculator", "finance-tools", { description: "P&L calculator", iconName: "TrendingUp", toolType: "profit-loss" }),
  makeTool("Discount Calculator", "finance-tools", { description: "Calculate discounts", iconName: "Tag", toolType: "discount-calculator", popular: true }),
  makeTool("ROI Calculator", "finance-tools", { description: "Return on investment", iconName: "LineChart", toolType: "roi-calculator" }),
  makeTool("Bill Splitter", "finance-tools", { description: "Split bills evenly", iconName: "Divide", toolType: "bill-splitter", popular: true }),
  makeTool("Tip Calculator", "finance-tools", { description: "Calculate tips", iconName: "Coins", toolType: "tip-calculator" }),
  makeTool("Currency Converter", "finance-tools", { description: "Convert currencies", iconName: "DollarSign", toolType: "currency-converter" }),
  makeTool("Compound Interest Calculator", "finance-tools", { description: "Compound growth calc", iconName: "TrendingUp", toolType: "compound-interest", popular: true }),
];

// ===== HEALTH & FITNESS =====
const healthTools: Tool[] = [
  makeTool("BMI Calculator", "health-tools", { description: "Body Mass Index", iconName: "Scale", toolType: "bmi-calculator", popular: true }),
  makeTool("Calorie Calculator", "health-tools", { description: "Daily calorie needs", iconName: "Flame", toolType: "calorie-calculator" }),
  makeTool("Water Intake Calculator", "health-tools", { description: "Daily water needs", iconName: "Droplets", toolType: "water-intake" }),
  makeTool("Heart Rate Zone Calculator", "health-tools", { description: "Target heart rate", iconName: "HeartPulse", toolType: "heart-rate" }),
  makeTool("BMR Calculator", "health-tools", { description: "Basal metabolic rate", iconName: "Flame", toolType: "bmr-calculator" }),
  makeTool("TDEE Calculator", "health-tools", { description: "Total daily energy", iconName: "Activity", toolType: "calorie-calculator" }),
  makeTool("Sleep Calculator", "health-tools", { description: "Optimal sleep times", iconName: "Moon", toolType: "sleep-calculator" }),
];

// ===== EDUCATION =====
const educationTools: Tool[] = [
  makeTool("GPA Calculator", "education-tools", { description: "Grade point average", iconName: "GraduationCap", toolType: "gpa-calculator", popular: true }),
  makeTool("Percentage Calculator", "education-tools", { description: "Calculate percentages", iconName: "Percent", toolType: "percentage-calculator" }),
  makeTool("CGPA Calculator", "education-tools", { description: "Cumulative GPA", iconName: "GraduationCap", toolType: "gpa-calculator" }),
  makeTool("Attendance Calculator", "education-tools", { description: "Track attendance", iconName: "CalendarCheck", toolType: "percentage-calculator" }),
  makeTool("Test Score Calculator", "education-tools", { description: "Calculate test scores", iconName: "ClipboardCheck", toolType: "percentage-calculator" }),
];

// ===== GENERATORS =====
const generatorsTools: Tool[] = [
  makeTool("Random Number Generator", "generators", { description: "Generate random numbers", iconName: "Hash", toolType: "random-number", popular: true }),
  makeTool("Random Name Generator", "generators", { description: "Generate random names", iconName: "User", toolType: "random-name" }),
  makeTool("Random Password Generator", "generators", { description: "Strong random passwords", iconName: "KeyRound", toolType: "password-generator", popular: true }),
  makeTool("Random Quote Generator", "generators", { description: "Inspirational quotes", iconName: "Quote", toolType: "random-quote" }),
  makeTool("Random Color Generator", "generators", { description: "Generate random colors", iconName: "Palette", toolType: "random-color" }),
  makeTool("Random IP Generator", "generators", { description: "Generate random IPs", iconName: "Network", toolType: "random-ip" }),
  makeTool("Random Email Generator", "generators", { description: "Generate fake emails", iconName: "Mail", toolType: "random-email" }),
  makeTool("Random UUID Generator", "generators", { description: "Generate UUIDs", iconName: "Fingerprint", toolType: "uuid-generator", popular: true }),
  makeTool("Random String Generator", "generators", { description: "Generate random strings", iconName: "Type", toolType: "random-string" }),
  makeTool("Random Username Generator", "generators", { description: "Generate usernames", iconName: "AtSign", toolType: "random-username" }),
  makeTool("Lorem Ipsum Generator", "generators", { description: "Placeholder text", iconName: "AlignLeft", toolType: "lorem-ipsum" }),
  makeTool("Random Word Generator", "generators", { description: "Generate random words", iconName: "Type", toolType: "random-word" }),
  makeTool("MAC Address Generator", "generators", { description: "Generate MAC addresses", iconName: "Network", toolType: "random-mac" }),
  makeTool("GUID Generator", "generators", { description: "Generate GUIDs", iconName: "Fingerprint", toolType: "uuid-generator" }),
  makeTool("Random Sentence Generator", "generators", { description: "Generate sentences", iconName: "AlignLeft", toolType: "random-sentence" }),
];

// ===== DATE & TIME =====
const dateTimeTools: Tool[] = [
  makeTool("Current Date & Time", "date-time-tools", { description: "Live date & time", iconName: "Clock", toolType: "current-time", popular: true }),
  makeTool("Age Calculator", "date-time-tools", { description: "Calculate your age", iconName: "Cake", toolType: "age-calculator", popular: true }),
  makeTool("Countdown Timer", "date-time-tools", { description: "Countdown to a date", iconName: "Timer", toolType: "countdown-timer" }),
  makeTool("Stopwatch", "date-time-tools", { description: "Precision stopwatch", iconName: "Timer", toolType: "stopwatch", popular: true }),
  makeTool("Time Zone Converter", "date-time-tools", { description: "Convert time zones", iconName: "Globe2", toolType: "timezone-converter" }),
  makeTool("Unix Timestamp Converter", "date-time-tools", { description: "Unix epoch converter", iconName: "Clock", toolType: "unix-converter" }),
  makeTool("Business Days Calculator", "date-time-tools", { description: "Working days between dates", iconName: "CalendarDays", toolType: "days-between" }),
  makeTool("Days Between Calculator", "date-time-tools", { description: "Days between dates", iconName: "CalendarRange", toolType: "days-between" }),
  makeTool("Leap Year Checker", "date-time-tools", { description: "Check leap years", iconName: "CalendarCheck", toolType: "leap-year" }),
  makeTool("Time Duration Calculator", "date-time-tools", { description: "Duration between times", iconName: "Hourglass", toolType: "days-between" }),
  makeTool("Pomodoro Timer", "date-time-tools", { description: "Focus timer", iconName: "Timer", toolType: "pomodoro" }),
  makeTool("World Clock", "date-time-tools", { description: "Multiple time zones", iconName: "Globe2", toolType: "timezone-converter" }),
];

// ===== IMAGE TOOLS =====
const imageTools: Tool[] = [
  makeTool("Image Compressor", "image-tools", { description: "Compress image files", iconName: "Minimize2", toolType: "image-compressor", popular: true }),
  makeTool("Image Resizer", "image-tools", { description: "Resize images", iconName: "Scaling", toolType: "image-resizer" }),
  makeTool("Image Rotator", "image-tools", { description: "Rotate images", iconName: "RotateCw", toolType: "image-rotator" }),
  makeTool("Image Converter", "image-tools", { description: "Convert image formats", iconName: "Image", toolType: "image-format-converter" }),
  makeTool("PNG to JPG", "image-tools", { description: "PNG to JPG converter", iconName: "Image", toolType: "image-format-converter" }),
  makeTool("JPG to PNG", "image-tools", { description: "JPG to PNG converter", iconName: "Image", toolType: "image-format-converter" }),
  makeTool("Image to Base64", "image-tools", { description: "Convert image to Base64", iconName: "FileCode2", toolType: "image-to-base64" }),
  makeTool("QR Code Generator", "image-tools", { description: "Generate QR codes", iconName: "QrCode", toolType: "qr-generator" }),
  makeTool("Color Palette Generator", "image-tools", { description: "Generate color palettes", iconName: "Palette", toolType: "random-color" }),
  makeTool("Gradient Generator", "image-tools", { description: "Create CSS gradients", iconName: "Palette", toolType: "gradient-generator" }),
  makeTool("Image Filter", "image-tools", { description: "Apply photo filters", iconName: "SlidersHorizontal", toolType: "image-filter" }),
];

// ===== SECURITY =====
const securityTools: Tool[] = [
  makeTool("MD5 Hash Generator", "security-tools", { description: "Generate MD5 hash", iconName: "Hash", toolType: "hash-generator", popular: true }),
  makeTool("SHA1 Hash Generator", "security-tools", { description: "Generate SHA1 hash", iconName: "Hash", toolType: "hash-generator" }),
  makeTool("SHA256 Hash Generator", "security-tools", { description: "Generate SHA256 hash", iconName: "Hash", toolType: "hash-generator", popular: true }),
  makeTool("SHA512 Hash Generator", "security-tools", { description: "Generate SHA512 hash", iconName: "Hash", toolType: "hash-generator" }),
  makeTool("Password Strength Checker", "security-tools", { description: "Check password strength", iconName: "ShieldCheck", toolType: "password-strength", popular: true }),
  makeTool("Password Generator", "security-tools", { description: "Strong password generator", iconName: "KeyRound", toolType: "password-generator", popular: true }),
  makeTool("Base64 Encode", "security-tools", { description: "Encode to Base64", iconName: "FileCode2", toolType: "base64-converter" }),
  makeTool("Base64 Decode", "security-tools", { description: "Decode from Base64", iconName: "FileCode2", toolType: "base64-converter" }),
  makeTool("URL Encode", "security-tools", { description: "URL encode text", iconName: "Link2", toolType: "url-encoder" }),
  makeTool("URL Decode", "security-tools", { description: "URL decode text", iconName: "Link2", toolType: "url-encoder" }),
  makeTool("HTML Encode", "security-tools", { description: "HTML entity encode", iconName: "Code2", toolType: "html-encoder" }),
  makeTool("HTML Decode", "security-tools", { description: "HTML entity decode", iconName: "Code2", toolType: "html-encoder" }),
  makeTool("Random Token Generator", "security-tools", { description: "Generate secure tokens", iconName: "KeyRound", toolType: "random-string" }),
];

// ===== DATA & ANALYSIS =====
const dataTools: Tool[] = [
  makeTool("JSON Viewer", "data-tools", { description: "View & explore JSON", iconName: "Braces", toolType: "json-formatter", popular: true }),
  makeTool("CSV to JSON", "data-tools", { description: "Convert CSV to JSON", iconName: "FileSpreadsheet", toolType: "csv-to-json" }),
  makeTool("JSON to CSV", "data-tools", { description: "Convert JSON to CSV", iconName: "FileSpreadsheet", toolType: "json-to-csv" }),
  makeTool("Statistics Calculator", "data-tools", { description: "Mean, median, mode", iconName: "Calculator", toolType: "statistics-calculator", popular: true }),
  makeTool("Mean Calculator", "data-tools", { description: "Calculate mean/average", iconName: "Sigma", toolType: "statistics-calculator" }),
  makeTool("Median Calculator", "data-tools", { description: "Calculate median", iconName: "BarChart3", toolType: "statistics-calculator" }),
  makeTool("Mode Calculator", "data-tools", { description: "Calculate mode", iconName: "BarChart3", toolType: "statistics-calculator" }),
  makeTool("Standard Deviation", "data-tools", { description: "Calculate std deviation", iconName: "TrendingDown", toolType: "statistics-calculator" }),
  makeTool("Variance Calculator", "data-tools", { description: "Calculate variance", iconName: "Activity", toolType: "statistics-calculator" }),
  makeTool("Chart Generator", "data-tools", { description: "Create data charts", iconName: "BarChart3", toolType: "chart-generator" }),
  makeTool("Duplicate Remover", "data-tools", { description: "Remove duplicate data", iconName: "CopyMinus", toolType: "case-converter" }),
  makeTool("Sort Data", "data-tools", { description: "Sort data lists", iconName: "ArrowDownAZ", toolType: "case-converter" }),
];

// ===== MISC =====
const miscTools: Tool[] = [
  makeTool("Morse Code Converter", "misc-tools", { description: "Text to Morse code", iconName: "Radio", toolType: "morse-code", popular: true }),
  makeTool("Roman Numeral Converter", "misc-tools", { description: "Numbers to Roman", iconName: "Hash", toolType: "roman-numeral", popular: true }),
  makeTool("Binary to Text", "misc-tools", { description: "Decode binary to text", iconName: "Binary", toolType: "text-to-binary" }),
  makeTool("Hex to ASCII", "misc-tools", { description: "Convert hex to ASCII", iconName: "Hexagon", toolType: "ascii-converter" }),
  makeTool("Prime Number Checker", "misc-tools", { description: "Check if number is prime", iconName: "Hash", toolType: "prime-checker", popular: true }),
  makeTool("Factorization Tool", "misc-tools", { description: "Prime factorization", iconName: "Divide", toolType: "prime-checker" }),
  makeTool("Fibonacci Calculator", "misc-tools", { description: "Generate Fibonacci sequence", iconName: "Spline", toolType: "fibonacci" }),
  makeTool("Aspect Ratio Calculator", "misc-tools", { description: "Calculate aspect ratio", iconName: "Ratio", toolType: "aspect-ratio" }),
  makeTool("Zodiac Sign Finder", "misc-tools", { description: "Find your zodiac sign", iconName: "Sparkles", toolType: "zodiac-finder" }),
  makeTool("Love Calculator", "misc-tools", { description: "Calculate love score", iconName: "Heart", toolType: "love-calculator" }),
  makeTool("Numerology Calculator", "misc-tools", { description: "Life path number", iconName: "Hash", toolType: "numerology" }),
  makeTool("Military Alphabet", "misc-tools", { description: "NATO phonetic alphabet", iconName: "Spellcheck", toolType: "morse-code" }),
  makeTool("Pig Latin Converter", "misc-tools", { description: "Convert to Pig Latin", iconName: "Type", toolType: "case-converter" }),
];

export const allTools: Tool[] = [
  ...calculatorsTools,
  ...pdfTools,
  ...convertersTools,
  ...textTools,
  ...webSeoTools,
  ...developerTools,
  ...financeTools,
  ...healthTools,
  ...educationTools,
  ...generatorsTools,
  ...dateTimeTools,
  ...imageTools,
  ...securityTools,
  ...dataTools,
  ...miscTools,
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getToolsByCategory(categoryId: string): Tool[] {
  return allTools.filter((t) => t.categoryId === categoryId);
}

export function getPopularTools(): Tool[] {
  return allTools.filter((t) => t.popular);
}

export function searchTools(query: string): Tool[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  return allTools.filter(
    (t) =>
      t.name.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      getCategoryById(t.categoryId)?.name.toLowerCase().includes(q)
  );
}

export function getToolById(id: string): Tool | undefined {
  return allTools.find((t) => t.id === id);
}

export const totalToolCount = allTools.length;
