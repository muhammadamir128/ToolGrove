"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

// Loading fallback component
function ToolLoading() {
  return (
    <div className="flex min-h-[300px] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600" />
        <p className="text-sm text-slate-500 dark:text-slate-400">Loading tool...</p>
      </div>
    </div>
  );
}

// Map each toolType to its file module and export name
const toolModuleMap: Record<string, { file: "calc" | "text" | "gen" | "pdf"; exportName: string }> = {
  // Calculators / Finance / Health
  "basic-calculator": { file: "calc", exportName: "basicCalculator" },
  "scientific-calculator": { file: "calc", exportName: "scientificCalculator" },
  "percentage-calculator": { file: "calc", exportName: "percentageCalculator" },
  "compound-interest": { file: "calc", exportName: "compoundInterest" },
  "simple-interest": { file: "calc", exportName: "simpleInterest" },
  "emi-calculator": { file: "calc", exportName: "emiCalculator" },
  "loan-calculator": { file: "calc", exportName: "loanCalculator" },
  "unit-converter": { file: "calc", exportName: "unitConverter" },
  "temperature-converter": { file: "calc", exportName: "temperatureConverter" },
  "age-calculator": { file: "calc", exportName: "ageCalculator" },
  "bmi-calculator": { file: "calc", exportName: "bmiCalculator" },
  "calorie-calculator": { file: "calc", exportName: "calorieCalculator" },
  "discount-calculator": { file: "calc", exportName: "discountCalculator" },
  "gpa-calculator": { file: "calc", exportName: "gpaCalculator" },
  "bill-splitter": { file: "calc", exportName: "billSplitter" },
  "tip-calculator": { file: "calc", exportName: "tipCalculator" },
  "currency-converter": { file: "calc", exportName: "currencyConverter" },
  "roi-calculator": { file: "calc", exportName: "roiCalculator" },
  "water-intake": { file: "calc", exportName: "waterIntake" },
  "heart-rate": { file: "calc", exportName: "heartRate" },
  "bmr-calculator": { file: "calc", exportName: "bmrCalculator" },
  "sleep-calculator": { file: "calc", exportName: "sleepCalculator" },
  "statistics-calculator": { file: "calc", exportName: "statisticsCalculator" },
  "chart-generator": { file: "calc", exportName: "chartGenerator" },

  // Text / Converters / Developer / Web-SEO
  "word-counter": { file: "text", exportName: "WordCounter" },
  "case-converter": { file: "text", exportName: "CaseConverter" },
  "lorem-ipsum": { file: "text", exportName: "LoremIpsum" },
  "json-formatter": { file: "text", exportName: "JsonFormatter" },
  "json-to-xml": { file: "text", exportName: "JsonToXml" },
  "xml-to-json": { file: "text", exportName: "XmlToJson" },
  "json-to-csv": { file: "text", exportName: "JsonToCsv" },
  "csv-to-json": { file: "text", exportName: "CsvToJson" },
  "base-converter": { file: "text", exportName: "BaseConverter" },
  "text-to-binary": { file: "text", exportName: "TextToBinary" },
  "ascii-converter": { file: "text", exportName: "AsciiConverter" },
  "base64-converter": { file: "text", exportName: "Base64Converter" },
  "url-encoder": { file: "text", exportName: "UrlEncoder" },
  "html-encoder": { file: "text", exportName: "HtmlEncoder" },
  "color-converter": { file: "text", exportName: "ColorConverter" },
  "markdown-to-html": { file: "text", exportName: "MarkdownToHtml" },
  "hash-generator": { file: "text", exportName: "HashGenerator" },
  "jwt-decoder": { file: "text", exportName: "JwtDecoder" },
  "regex-tester": { file: "text", exportName: "RegexTester" },
  "gradient-generator": { file: "text", exportName: "GradientGenerator" },
  "uuid-generator": { file: "text", exportName: "UuidGenerator" },
  "html-boilerplate": { file: "text", exportName: "HtmlBoilerplate" },
  "shadow-generator": { file: "text", exportName: "ShadowGenerator" },
  "cron-generator": { file: "text", exportName: "CronGenerator" },
  "meta-tag-generator": { file: "text", exportName: "MetaTagGenerator" },
  "keyword-density": { file: "text", exportName: "KeywordDensity" },
  "robots-generator": { file: "text", exportName: "RobotsGenerator" },
  "http-status": { file: "text", exportName: "HttpStatus" },
  "qr-generator": { file: "text", exportName: "QrGenerator" },
  "password-generator": { file: "text", exportName: "PasswordGenerator" },
  "slug-generator": { file: "text", exportName: "SlugGenerator" },
  "email-validator": { file: "text", exportName: "EmailValidator" },
  "utm-builder": { file: "text", exportName: "UtmBuilder" },
  "password-strength": { file: "text", exportName: "PasswordStrength" },
  "px-em": { file: "calc", exportName: "pxEm" },
  "vat-calculator": { file: "calc", exportName: "vatCalculator" },
  "profit-loss": { file: "calc", exportName: "profitLoss" },

  // PDF
  "pdf-merger": { file: "pdf", exportName: "pdfMerger" },
  "pdf-splitter": { file: "pdf", exportName: "pdfSplitter" },
  "pdf-extractor": { file: "pdf", exportName: "pdfExtractor" },
  "pdf-rotator": { file: "pdf", exportName: "pdfRotator" },
  "pdf-watermark": { file: "pdf", exportName: "pdfWatermark" },
  "pdf-cropper": { file: "pdf", exportName: "pdfCropper" },
  "image-to-pdf": { file: "pdf", exportName: "imageToPdf" },

  // Generators / DateTime / Image / Misc
  "random-number": { file: "gen", exportName: "RandomNumber" },
  "random-name": { file: "gen", exportName: "RandomName" },
  "random-quote": { file: "gen", exportName: "RandomQuote" },
  "random-color": { file: "gen", exportName: "RandomColor" },
  "random-ip": { file: "gen", exportName: "RandomIp" },
  "random-email": { file: "gen", exportName: "RandomEmail" },
  "random-string": { file: "gen", exportName: "RandomString" },
  "random-username": { file: "gen", exportName: "RandomUsername" },
  "random-word": { file: "gen", exportName: "RandomWord" },
  "random-mac": { file: "gen", exportName: "RandomMac" },
  "random-sentence": { file: "gen", exportName: "RandomSentence" },
  "current-time": { file: "gen", exportName: "CurrentTime" },
  "countdown-timer": { file: "gen", exportName: "CountdownTimer" },
  "stopwatch": { file: "gen", exportName: "Stopwatch" },
  "timezone-converter": { file: "gen", exportName: "TimezoneConverter" },
  "unix-converter": { file: "gen", exportName: "UnixConverter" },
  "days-between": { file: "gen", exportName: "DaysBetween" },
  "leap-year": { file: "gen", exportName: "LeapYear" },
  "pomodoro": { file: "gen", exportName: "Pomodoro" },
  "image-compressor": { file: "gen", exportName: "ImageCompressor" },
  "image-resizer": { file: "gen", exportName: "ImageResizer" },
  "image-rotator": { file: "gen", exportName: "ImageRotator" },
  "image-format-converter": { file: "gen", exportName: "ImageFormatConverter" },
  "image-to-base64": { file: "gen", exportName: "ImageToBase64" },
  "image-filter": { file: "gen", exportName: "ImageFilter" },
  "morse-code": { file: "gen", exportName: "MorseCode" },
  "roman-numeral": { file: "gen", exportName: "RomanNumeral" },
  "prime-checker": { file: "gen", exportName: "PrimeChecker" },
  "fibonacci": { file: "gen", exportName: "Fibonacci" },
  "aspect-ratio": { file: "gen", exportName: "AspectRatio" },
  "zodiac-finder": { file: "gen", exportName: "ZodiacFinder" },
  "love-calculator": { file: "gen", exportName: "LoveCalculator" },
  "numerology": { file: "gen", exportName: "Numerology" },
};

// Pre-build all dynamic components at module load time (not during render)
// This enables code-splitting: each file (calculators, text, generators, pdf) becomes a separate chunk
const lazyComponents: Record<string, ComponentType> = {};

for (const [toolType, mapping] of Object.entries(toolModuleMap)) {
  if (mapping.file === "calc") {
    lazyComponents[toolType] = dynamic(
      () => import("./calculators").then((m) => m[mapping.exportName as keyof typeof m] as ComponentType),
      { loading: ToolLoading, ssr: false }
    );
  } else if (mapping.file === "text") {
    lazyComponents[toolType] = dynamic(
      () => import("./text").then((m) => m[mapping.exportName as keyof typeof m] as ComponentType),
      { loading: ToolLoading, ssr: false }
    );
  } else if (mapping.file === "pdf") {
    lazyComponents[toolType] = dynamic(
      () => import("./pdf").then((m) => m[mapping.exportName as keyof typeof m] as ComponentType),
      { loading: ToolLoading, ssr: false }
    );
  } else {
    lazyComponents[toolType] = dynamic(
      () => import("./generators").then((m) => m[mapping.exportName as keyof typeof m] as ComponentType),
      { loading: ToolLoading, ssr: false }
    );
  }
}

// Get a lazy-loaded component for a toolType (lookup only, no creation during render)
export function getLazyToolComponent(toolType: string): ComponentType<Record<string, unknown>> | null {
  return (lazyComponents[toolType] as ComponentType<Record<string, unknown>>) || null;
}
