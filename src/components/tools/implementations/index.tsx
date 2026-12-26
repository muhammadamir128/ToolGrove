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
  "word-counter": { file: "text", exportName: "wordCounter" },
  "case-converter": { file: "text", exportName: "caseConverter" },
  "lorem-ipsum": { file: "text", exportName: "loremIpsum" },
  "json-formatter": { file: "text", exportName: "jsonFormatter" },
  "json-to-xml": { file: "text", exportName: "jsonToXml" },
  "xml-to-json": { file: "text", exportName: "xmlToJson" },
  "json-to-csv": { file: "text", exportName: "jsonToCsv" },
  "csv-to-json": { file: "text", exportName: "csvToJson" },
  "base-converter": { file: "text", exportName: "baseConverter" },
  "text-to-binary": { file: "text", exportName: "textToBinary" },
  "ascii-converter": { file: "text", exportName: "asciiConverter" },
  "base64-converter": { file: "text", exportName: "base64Converter" },
  "url-encoder": { file: "text", exportName: "urlEncoder" },
  "html-encoder": { file: "text", exportName: "htmlEncoder" },
  "color-converter": { file: "text", exportName: "colorConverter" },
  "markdown-to-html": { file: "text", exportName: "markdownToHtml" },
  "hash-generator": { file: "text", exportName: "hashGenerator" },
  "jwt-decoder": { file: "text", exportName: "jwtDecoder" },
  "regex-tester": { file: "text", exportName: "regexTester" },
  "gradient-generator": { file: "text", exportName: "gradientGenerator" },
  "uuid-generator": { file: "text", exportName: "uuidGenerator" },
  "html-boilerplate": { file: "text", exportName: "htmlBoilerplate" },
  "shadow-generator": { file: "text", exportName: "shadowGenerator" },
  "cron-generator": { file: "text", exportName: "cronGenerator" },
  "meta-tag-generator": { file: "text", exportName: "metaTagGenerator" },
  "keyword-density": { file: "text", exportName: "keywordDensity" },
  "robots-generator": { file: "text", exportName: "robotsGenerator" },
  "http-status": { file: "text", exportName: "httpStatus" },
  "qr-generator": { file: "text", exportName: "qrGenerator" },
  "password-generator": { file: "text", exportName: "passwordGenerator" },
  "slug-generator": { file: "text", exportName: "slugGenerator" },
  "email-validator": { file: "text", exportName: "emailValidator" },
  "utm-builder": { file: "text", exportName: "utmBuilder" },
  "password-strength": { file: "text", exportName: "passwordStrength" },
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
  "random-number": { file: "gen", exportName: "randomNumber" },
  "random-name": { file: "gen", exportName: "randomName" },
  "random-quote": { file: "gen", exportName: "randomQuote" },
  "random-color": { file: "gen", exportName: "randomColor" },
  "random-ip": { file: "gen", exportName: "randomIp" },
  "random-email": { file: "gen", exportName: "randomEmail" },
  "random-string": { file: "gen", exportName: "randomString" },
  "random-username": { file: "gen", exportName: "randomUsername" },
  "random-word": { file: "gen", exportName: "randomWord" },
  "random-mac": { file: "gen", exportName: "randomMac" },
  "random-sentence": { file: "gen", exportName: "randomSentence" },
  "current-time": { file: "gen", exportName: "currentTime" },
  "countdown-timer": { file: "gen", exportName: "countdownTimer" },
  "stopwatch": { file: "gen", exportName: "stopwatch" },
  "timezone-converter": { file: "gen", exportName: "timezoneConverter" },
  "unix-converter": { file: "gen", exportName: "unixConverter" },
  "days-between": { file: "gen", exportName: "daysBetween" },
  "leap-year": { file: "gen", exportName: "leapYear" },
  "pomodoro": { file: "gen", exportName: "pomodoro" },
  "image-compressor": { file: "gen", exportName: "imageCompressor" },
  "image-resizer": { file: "gen", exportName: "imageResizer" },
  "image-rotator": { file: "gen", exportName: "imageRotator" },
  "image-format-converter": { file: "gen", exportName: "imageFormatConverter" },
  "image-to-base64": { file: "gen", exportName: "imageToBase64" },
  "image-filter": { file: "gen", exportName: "imageFilter" },
  "morse-code": { file: "gen", exportName: "morseCode" },
  "roman-numeral": { file: "gen", exportName: "romanNumeral" },
  "prime-checker": { file: "gen", exportName: "primeChecker" },
  "fibonacci": { file: "gen", exportName: "fibonacci" },
  "aspect-ratio": { file: "gen", exportName: "aspectRatio" },
  "zodiac-finder": { file: "gen", exportName: "zodiacFinder" },
  "love-calculator": { file: "gen", exportName: "loveCalculator" },
  "numerology": { file: "gen", exportName: "numerology" },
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
export function getLazyToolComponent(toolType: string): ComponentType | null {
  return lazyComponents[toolType] || null;
}
