"use client";

import { useEffect, useState, useMemo } from "react";
import QRCode from "qrcode";
import {
  RefreshCw,
  Eye,
  Search,
  Plus,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowRight,
  Zap,
  ClipboardPaste,
  X,
  ArrowLeftRight,
  Copy,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  CopyButton,
  DownloadButton,
  ToolField,
  ToolResult,
  OutputArea,
  ToolToolbar,
  ToolSection,
  InfoBanner,
  NumberInput,
} from "./shared";

const cardClass =
  "rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900";

// Action button helper (small reusable)
function ActionBtn({
  onClick,
  children,
  active,
  className,
}: {
  onClick: () => void;
  children: React.ReactNode;
  active?: boolean;
  className?: string;
}) {
  return (
    <Button
      variant={active ? "default" : "outline"}
      size="sm"
      onClick={onClick}
      className={cn(active && "bg-emerald-600 hover:bg-emerald-700", className)}
    >
      {children}
    </Button>
  );
}

const emptyArr: string[] = [];

// ===========================================================================
// MD5 implementation (compact, UTF-8 aware)
// ===========================================================================
const md5 = (function () {
  function safeAdd(x: number, y: number) {
    const lsw = (x & 0xffff) + (y & 0xffff);
    const msw = (x >> 16) + (y >> 16) + (lsw >> 16);
    return (msw << 16) | (lsw & 0xffff);
  }
  function bitRol(num: number, cnt: number) {
    return (num << cnt) | (num >>> (32 - cnt));
  }
  function cmn(q: number, a: number, b: number, x: number, s: number, t: number) {
    return safeAdd(bitRol(safeAdd(safeAdd(a, q), safeAdd(x, t)), s), b);
  }
  function ff(a: number, b: number, c: number, d: number, x: number, s: number, t: number) {
    return cmn((b & c) | (~b & d), a, b, x, s, t);
  }
  function gg(a: number, b: number, c: number, d: number, x: number, s: number, t: number) {
    return cmn((b & d) | (c & ~d), a, b, x, s, t);
  }
  function hh(a: number, b: number, c: number, d: number, x: number, s: number, t: number) {
    return cmn(b ^ c ^ d, a, b, x, s, t);
  }
  function ii(a: number, b: number, c: number, d: number, x: number, s: number, t: number) {
    return cmn(c ^ (b | ~d), a, b, x, s, t);
  }
  function binlMD5(x: number[], len: number) {
    x[len >> 5] = (x[len >> 5] || 0) | (0x80 << len % 32);
    x[(((len + 64) >>> 9) << 4) + 14] = len;
    let a = 1732584193,
      b = -271733879,
      c = -1732584194,
      d = 271733878;
    for (let i = 0; i < x.length; i += 16) {
      const oa = a,
        ob = b,
        oc = c,
        od = d;
      a = ff(a, b, c, d, x[i] | 0, 7, -680876936);
      b = ff(b, c, d, a, x[i + 1] | 0, 12, -389564586);
      c = ff(c, d, a, b, x[i + 2] | 0, 17, 606105819);
      d = ff(d, a, b, c, x[i + 3] | 0, 22, -1044525330);
      a = ff(a, b, c, d, x[i + 4] | 0, 7, -176418897);
      b = ff(b, c, d, a, x[i + 5] | 0, 12, 1200080426);
      c = ff(c, d, a, b, x[i + 6] | 0, 17, -1473231341);
      d = ff(d, a, b, c, x[i + 7] | 0, 22, -45705983);
      a = ff(a, b, c, d, x[i + 8] | 0, 7, 1770035416);
      b = ff(b, c, d, a, x[i + 9] | 0, 12, -1958414417);
      c = ff(c, d, a, b, x[i + 10] | 0, 17, -42063);
      d = ff(d, a, b, c, x[i + 11] | 0, 22, -1990404162);
      a = ff(a, b, c, d, x[i + 12] | 0, 7, 1804603682);
      b = ff(b, c, d, a, x[i + 13] | 0, 12, -40341101);
      c = ff(c, d, a, b, x[i + 14] | 0, 17, -1502002290);
      d = ff(d, a, b, c, x[i + 15] | 0, 22, 1236535329);
      a = gg(a, b, c, d, x[i + 1] | 0, 5, -165796510);
      b = gg(b, c, d, a, x[i + 6] | 0, 9, -1069501632);
      c = gg(c, d, a, b, x[i + 11] | 0, 14, 643717713);
      d = gg(d, a, b, c, x[i] | 0, 20, -373897302);
      a = gg(a, b, c, d, x[i + 5] | 0, 5, -701558691);
      b = gg(b, c, d, a, x[i + 10] | 0, 9, 38016083);
      c = gg(c, d, a, b, x[i + 15] | 0, 14, -660478335);
      d = gg(d, a, b, c, x[i + 4] | 0, 20, -405537848);
      a = gg(a, b, c, d, x[i + 9] | 0, 5, 568446438);
      b = gg(b, c, d, a, x[i + 14] | 0, 9, -1019803690);
      c = gg(c, d, a, b, x[i + 3] | 0, 14, -187363961);
      d = gg(d, a, b, c, x[i + 8] | 0, 20, 1163531501);
      a = gg(a, b, c, d, x[i + 13] | 0, 5, -1444681467);
      b = gg(b, c, d, a, x[i + 2] | 0, 9, -51403784);
      c = gg(c, d, a, b, x[i + 7] | 0, 14, 1735328473);
      d = gg(d, a, b, c, x[i + 12] | 0, 20, -1926607734);
      a = hh(a, b, c, d, x[i + 5] | 0, 4, -378558);
      b = hh(b, c, d, a, x[i + 8] | 0, 11, -2022574463);
      c = hh(c, d, a, b, x[i + 11] | 0, 16, 1839030562);
      d = hh(d, a, b, c, x[i + 14] | 0, 23, -35309556);
      a = hh(a, b, c, d, x[i + 1] | 0, 4, -1530992060);
      b = hh(b, c, d, a, x[i + 4] | 0, 11, 1272893353);
      c = hh(c, d, a, b, x[i + 7] | 0, 16, -155497632);
      d = hh(d, a, b, c, x[i + 10] | 0, 23, -1094730640);
      a = hh(a, b, c, d, x[i + 13] | 0, 4, 681279174);
      b = hh(b, c, d, a, x[i] | 0, 11, -358537222);
      c = hh(c, d, a, b, x[i + 3] | 0, 16, -722521979);
      d = hh(d, a, b, c, x[i + 6] | 0, 23, 76029189);
      a = hh(a, b, c, d, x[i + 9] | 0, 4, -640364487);
      b = hh(b, c, d, a, x[i + 12] | 0, 11, -421815835);
      c = hh(c, d, a, b, x[i + 15] | 0, 16, 530742520);
      d = hh(d, a, b, c, x[i + 2] | 0, 23, -995338651);
      a = ii(a, b, c, d, x[i] | 0, 6, -198630844);
      b = ii(b, c, d, a, x[i + 7] | 0, 10, 1126891415);
      c = ii(c, d, a, b, x[i + 14] | 0, 15, -1416354905);
      d = ii(d, a, b, c, x[i + 5] | 0, 21, -57434055);
      a = ii(a, b, c, d, x[i + 12] | 0, 6, 1700485571);
      b = ii(b, c, d, a, x[i + 3] | 0, 10, -1894986606);
      c = ii(c, d, a, b, x[i + 10] | 0, 15, -1051523);
      d = ii(d, a, b, c, x[i + 1] | 0, 21, -2054922799);
      a = ii(a, b, c, d, x[i + 8] | 0, 6, 1873313359);
      b = ii(b, c, d, a, x[i + 15] | 0, 10, -30611744);
      c = ii(c, d, a, b, x[i + 6] | 0, 15, -1560198380);
      d = ii(d, a, b, c, x[i + 13] | 0, 21, 1309151649);
      a = ii(a, b, c, d, x[i + 4] | 0, 6, -145523070);
      b = ii(b, c, d, a, x[i + 11] | 0, 10, -1120210379);
      c = ii(c, d, a, b, x[i + 2] | 0, 15, 718787259);
      d = ii(d, a, b, c, x[i + 9] | 0, 21, -343485551);
      a = safeAdd(a, oa);
      b = safeAdd(b, ob);
      c = safeAdd(c, oc);
      d = safeAdd(d, od);
    }
    return [a, b, c, d];
  }
  function binl2hex(binarray: number[]) {
    const hex = "0123456789abcdef";
    let str = "";
    for (let i = 0; i < binarray.length * 4; i++) {
      str +=
        hex.charAt((binarray[i >> 2] >> ((i % 4) * 8 + 4)) & 0xf) +
        hex.charAt((binarray[i >> 2] >> ((i % 4) * 8)) & 0xf);
    }
    return str;
  }
  function str2binl(str: string) {
    const bin: number[] = [];
    const mask = (1 << 8) - 1;
    for (let i = 0; i < str.length * 8; i += 8) {
      bin[i >> 5] = (bin[i >> 5] || 0) | ((str.charCodeAt(i / 8) & mask) << (i % 32));
    }
    return bin;
  }
  function utf8(s: string) {
    s = s.replace(/\r\n/g, "\n");
    let u = "";
    for (let n = 0; n < s.length; n++) {
      const c = s.charCodeAt(n);
      if (c < 128) u += String.fromCharCode(c);
      else if (c < 2048) {
        u += String.fromCharCode((c >> 6) | 192);
        u += String.fromCharCode((c & 63) | 128);
      } else {
        u += String.fromCharCode((c >> 12) | 224);
        u += String.fromCharCode(((c >> 6) & 63) | 128);
        u += String.fromCharCode((c & 63) | 128);
      }
    }
    return u;
  }
  return function (s: string) {
    const x = str2binl(utf8(s));
    return binl2hex(binlMD5(x, s.length * 8));
  };
})();

async function shaHash(algorithm: string, message: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);
  const hashBuffer = await crypto.subtle.digest(algorithm, data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

// ===========================================================================
// 1. wordCounter
// ===========================================================================
export const WordCounter = () => {
  const [text, setText] = useState("");
  const stats = useMemo(() => {
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g, "").length;
    const words = (text.trim().match(/\S+/g) || emptyArr).length;
    const sentences = (text.match(/[.!?]+(\s|$)/g) || emptyArr).length;
    const paragraphs = text.trim()
      ? text.trim().split(/\n\s*\n/).filter((p) => p.trim()).length
      : 0;
    const lines = text ? text.split(/\n/).length : 0;
    const readTime = Math.max(words > 0 ? 1 : 0, Math.ceil(words / 200));
    const speakTime = Math.max(words > 0 ? 1 : 0, Math.ceil(words / 130));
    return { chars, charsNoSpace, words, sentences, paragraphs, lines, readTime, speakTime };
  }, [text]);

  return (
    <div className="space-y-4">
      <ToolField label="Your text">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste or type your text here..."
          className="min-h-[180px] resize-y"
        />
      </ToolField>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <ToolResult label="Words" value={stats.words} />
        <ToolResult label="Characters" value={stats.chars} />
        <ToolResult label="No Spaces" value={stats.charsNoSpace} />
        <ToolResult label="Sentences" value={stats.sentences} />
        <ToolResult label="Paragraphs" value={stats.paragraphs} />
        <ToolResult label="Lines" value={stats.lines} />
        <ToolResult label="Reading Time" value={`${stats.readTime}m`} hint="at 200 wpm" />
        <ToolResult label="Speaking Time" value={`${stats.speakTime}m`} hint="at 130 wpm" />
      </div>
    </div>
  );
};

// ===========================================================================
// 2. caseConverter
// ===========================================================================
const toTitleCase = (s: string) =>
  s.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
const toSentenceCase = (s: string) =>
  s
    .toLowerCase()
    .replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
const toCamel = (s: string) =>
  s
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase())
    .replace(/^./, (c) => c.toLowerCase());
const toSnake = (s: string) =>
  s
    .replace(/([a-z])([A-Z])/g, "$1_$2")
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .toLowerCase()
    .replace(/^_|_$/g, "");
const toKebab = (s: string) =>
  s
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .toLowerCase()
    .replace(/^-|-$/g, "");
const toConst = (s: string) =>
  s
    .replace(/([a-z])([A-Z])/g, "$1_$2")
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .toUpperCase()
    .replace(/^_|_$/g, "");
const rot13 = (s: string) =>
  s.replace(/[a-zA-Z]/g, (c) => {
    const code = c.charCodeAt(0);
    const base = code >= 97 ? 97 : 65;
    return String.fromCharCode(((code - base + 13) % 26) + base);
  });
const caesar = (s: string, shift: number) =>
  s.replace(/[a-zA-Z]/g, (c) => {
    const code = c.charCodeAt(0);
    const base = code >= 97 ? 97 : 65;
    return String.fromCharCode((((code - base + shift) % 26) + 26) % 26 + base);
  });
const pigLatin = (s: string) =>
  s.replace(/\b([a-zA-Z])([a-zA-Z']*)\b/g, (_, first: string, rest: string) => {
    if (/[aeiouAEIOU]/.test(first)) return first + rest + "way";
    return rest + first + "ay";
  });

export const CaseConverter = () => {
  const [text, setText] = useState("");
  const [output, setOutput] = useState("");
  const [find, setFind] = useState("");
  const [replace, setReplace] = useState("");
  const [caesarShift, setCaesarShift] = useState("3");

  const apply = (fn: (s: string) => string, label?: string) => {
    if (!text) {
      toast.error("Please enter some text");
      return;
    }
    setOutput(fn(text));
    if (label) toast.success(`${label} applied`);
  };

  const buttons: { label: string; fn: () => void }[] = [
    { label: "UPPERCASE", fn: () => apply((s) => s.toUpperCase(), "UPPERCASE") },
    { label: "lowercase", fn: () => apply((s) => s.toLowerCase(), "lowercase") },
    { label: "Title Case", fn: () => apply(toTitleCase, "Title Case") },
    { label: "Sentence case", fn: () => apply(toSentenceCase, "Sentence case") },
    { label: "camelCase", fn: () => apply(toCamel, "camelCase") },
    { label: "snake_case", fn: () => apply(toSnake, "snake_case") },
    { label: "kebab-case", fn: () => apply(toKebab, "kebab-case") },
    { label: "CONSTANT_CASE", fn: () => apply(toConst, "CONSTANT_CASE") },
    { label: "Reverse Text", fn: () => apply((s) => s.split("").reverse().join(""), "Reverse") },
    {
      label: "Remove Dup Lines",
      fn: () => apply((s) => Array.from(new Set(s.split("\n"))).join("\n"), "Dedup"),
    },
    {
      label: "Remove Extra Spaces",
      fn: () =>
        apply(
          (s) =>
            s
              .replace(/[ \t]+/g, " ")
              .replace(/^\s+|\s+$/gm, "")
              .replace(/\n{3,}/g, "\n\n"),
          "Trim spaces",
        ),
    },
    { label: "Sort A-Z", fn: () => apply((s) => s.split("\n").sort().join("\n"), "Sort A-Z") },
    {
      label: "Sort Z-A",
      fn: () => apply((s) => s.split("\n").sort().reverse().join("\n"), "Sort Z-A"),
    },
    { label: "ROT13", fn: () => apply(rot13, "ROT13") },
    { label: "Pig Latin", fn: () => apply(pigLatin, "Pig Latin") },
    {
      label: "Extract Emails",
      fn: () =>
        apply(
          (s) =>
            (s.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || emptyArr).join("\n"),
          "Extract emails",
        ),
    },
    {
      label: "Extract URLs",
      fn: () => apply((s) => (s.match(/https?:\/\/[^\s]+/g) || emptyArr).join("\n"), "Extract URLs"),
    },
    {
      label: "Extract Numbers",
      fn: () => apply((s) => (s.match(/-?\d+(\.\d+)?/g) || emptyArr).join("\n"), "Extract numbers"),
    },
  ];

  return (
    <div className="space-y-4">
      <ToolField label="Input text">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter your text here..."
          className="min-h-[140px] resize-y"
        />
      </ToolField>
      <div className="flex flex-wrap gap-2">
        {buttons.map((b) => (
          <ActionBtn key={b.label} onClick={b.fn}>
            {b.label}
          </ActionBtn>
        ))}
      </div>
      <Card className={cn(cardClass, "space-y-3")}>
        <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
          <Input value={find} onChange={(e) => setFind(e.target.value)} placeholder="Find..." />
          <Input
            value={replace}
            onChange={(e) => setReplace(e.target.value)}
            placeholder="Replace with..."
          />
          <ActionBtn onClick={() => apply((s) => s.split(find).join(replace), "Replace")}>
            Replace
          </ActionBtn>
        </div>
        <div className="flex gap-2 items-end">
          <div className="w-32">
            <NumberInput
              label="Caesar shift"
              value={caesarShift}
              onChange={setCaesarShift}
              min={1}
              max={25}
            />
          </div>
          <ActionBtn
            onClick={() => apply((s) => caesar(s, parseInt(caesarShift, 10) || 1), "Caesar cipher")}
          >
            Apply Caesar
          </ActionBtn>
        </div>
      </Card>
      <OutputArea value={output} />
    </div>
  );
};

// ===========================================================================
// 3. loremIpsum
// ===========================================================================
const LOREM_WORDS =
  "lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum".split(
    " ",
  );
const randomWords = (n: number) => {
  const out: string[] = [];
  for (let i = 0; i < n; i++) out.push(LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)]);
  return out;
};
const makeSentence = () => {
  const len = 8 + Math.floor(Math.random() * 12);
  const words = randomWords(len);
  words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1);
  // randomly add a comma
  if (len > 10) {
    const pos = 4 + Math.floor(Math.random() * 4);
    words[pos] = words[pos] + ",";
  }
  return words.join(" ") + ".";
};
const makeParagraph = () => {
  const len = 3 + Math.floor(Math.random() * 4);
  return Array.from({ length: len }, makeSentence).join(" ");
};

export const LoremIpsum = () => {
  const [count, setCount] = useState("5");
  const [unit, setUnit] = useState("paragraphs");
  const [startClassic, setStartClassic] = useState(true);
  const [output, setOutput] = useState("");

  const generate = () => {
    const n = Math.max(1, Math.min(100, parseInt(count, 10) || 1));
    let parts: string[] = [];
    if (unit === "paragraphs") {
      parts = Array.from({ length: n }, makeParagraph);
    } else if (unit === "sentences") {
      parts = Array.from({ length: n }, makeSentence);
    } else {
      const ws = randomWords(n);
      ws[0] = ws[0].charAt(0).toUpperCase() + ws[0].slice(1);
      parts = [ws.join(" ") + "."];
    }
    if (startClassic && parts.length > 0) {
      parts[0] = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. " + parts[0];
    }
    const text = parts.join("\n\n");
    setOutput(text);
    toast.success("Lorem ipsum generated");
  };

  return (
    <div className="space-y-4">
      <Card className={cn(cardClass, "grid gap-3 sm:grid-cols-3")}>
        <NumberInput label="Count" value={count} onChange={setCount} min={1} max={100} />
        <ToolField label="Type">
          <Select value={unit} onValueChange={setUnit}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="paragraphs">Paragraphs</SelectItem>
              <SelectItem value="sentences">Sentences</SelectItem>
              <SelectItem value="words">Words</SelectItem>
            </SelectContent>
          </Select>
        </ToolField>
        <ToolField label="Start with classic">
          <div className="flex items-center gap-2 h-9">
            <Switch checked={startClassic} onCheckedChange={setStartClassic} />
            <span className="text-sm text-slate-500">{startClassic ? "Yes" : "No"}</span>
          </div>
        </ToolField>
      </Card>
      <ToolToolbar>
        <Button
          onClick={generate}
          className="bg-emerald-600 hover:bg-emerald-700 gap-1.5"
        >
          <RefreshCw className="h-4 w-4" /> Generate
        </Button>
        {output && <CopyButton text={output} label="Copy All" />}
      </ToolToolbar>
      {output && (
        <Card className={cn(cardClass, "max-h-96 overflow-y-auto space-y-2")}>
          {output.split("\n\n").map((p, i) => (
            <p key={i} className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {p}
            </p>
          ))}
        </Card>
      )}
    </div>
  );
};

// ===========================================================================
// 4. jsonFormatter
// ===========================================================================
export const JsonFormatter = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [indent, setIndent] = useState("2");

  const format = () => {
    try {
      const parsed = JSON.parse(input);
      const space = indent === "tab" ? "\t" : parseInt(indent, 10);
      setOutput(JSON.stringify(parsed, null, space));
      setError("");
      toast.success("JSON formatted");
    } catch (e) {
      setError(String(e));
      toast.error("Invalid JSON");
    }
  };
  const minify = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError("");
      toast.success("JSON minified");
    } catch (e) {
      setError(String(e));
      toast.error("Invalid JSON");
    }
  };
  const validate = () => {
    try {
      JSON.parse(input);
      setError("");
      toast.success("Valid JSON ✓");
    } catch (e) {
      setError(String(e));
      toast.error("Invalid JSON");
    }
  };

  return (
    <div className="space-y-4">
      <ToolField label="JSON input">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='{"name": "John", "age": 30}'
          className="min-h-[160px] resize-y font-mono text-sm"
        />
      </ToolField>
      <ToolToolbar>
        <Button onClick={format} className="bg-emerald-600 hover:bg-emerald-700">
          Format
        </Button>
        <Button onClick={minify} variant="outline">
          Minify
        </Button>
        <Button onClick={validate} variant="outline">
          Validate
        </Button>
        <div className="ml-auto flex items-center gap-2">
          <Label className="text-sm text-slate-500">Indent:</Label>
          <Select value={indent} onValueChange={setIndent}>
            <SelectTrigger className="w-28">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2">2 spaces</SelectItem>
              <SelectItem value="4">4 spaces</SelectItem>
              <SelectItem value="tab">Tab</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </ToolToolbar>
      {error && (
        <InfoBanner type="warning">
          <pre className="whitespace-pre-wrap font-mono text-xs">{error}</pre>
        </InfoBanner>
      )}
      <OutputArea value={output} />
    </div>
  );
};

// ===========================================================================
// 5. jsonToXml
// ===========================================================================
function escapeXml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
function jsonToXmlString(obj: any, root = "root"): string {
  const build = (data: any, name: string, indent: number): string => {
    const pad = "  ".repeat(indent);
    const safeName = name.replace(/^[0-9-]/g, "_").replace(/[^a-zA-Z0-9_-]/g, "_") || "_";
    if (data === null || data === undefined) return `${pad}<${safeName}/>`;
    if (Array.isArray(data)) {
      return data.map((item) => build(item, safeName, indent)).join("\n");
    }
    if (typeof data === "object") {
      const attrs = Object.entries(data)
        .filter(([k]) => k.startsWith("@"))
        .map(([k, v]) => ` ${k.slice(1)}="${escapeXml(String(v))}"`)
        .join("");
      const children = Object.entries(data).filter(([k]) => !k.startsWith("@"));
      if (children.length === 0) return `${pad}<${safeName}${attrs}/>`;
      const inner = children
        .map(([k, v]) => build(v, k, indent + 1))
        .join("\n");
      return `${pad}<${safeName}${attrs}>\n${inner}\n${pad}</${safeName}>`;
    }
    return `${pad}<${safeName}>${escapeXml(String(data))}</${safeName}>`;
  };
  return `<?xml version="1.0" encoding="UTF-8"?>\n${build(obj, root, 0)}`;
}

export const JsonToXml = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [root, setRoot] = useState("root");

  const convert = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(jsonToXmlString(parsed, root || "root"));
      setError("");
      toast.success("Converted to XML");
    } catch (e) {
      setError(String(e));
      setOutput("");
      toast.error("Invalid JSON");
    }
  };

  return (
    <div className="space-y-4">
      <ToolField label="JSON input">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='{"user": {"name": "John", "age": 30}}'
          className="min-h-[160px] resize-y font-mono text-sm"
        />
      </ToolField>
      <div className="flex flex-wrap gap-3 items-end">
        <div className="w-48">
          <ToolField label="Root element name">
            <Input value={root} onChange={(e) => setRoot(e.target.value)} placeholder="root" />
          </ToolField>
        </div>
        <Button onClick={convert} className="bg-emerald-600 hover:bg-emerald-700">
          Convert to XML
        </Button>
      </div>
      {error && <InfoBanner type="warning">{error}</InfoBanner>}
      {output && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">
              XML Output
            </Label>
            <div className="flex gap-2">
              <CopyButton text={output} />
              <DownloadButton content={output} filename="output.xml" />
            </div>
          </div>
          <Textarea
            readOnly
            value={output}
            placeholder="XML will appear here..."
            className="min-h-[200px] resize-y font-mono text-sm bg-slate-50 dark:bg-slate-950"
          />
        </div>
      )}
    </div>
  );
};

// ===========================================================================
// 6. xmlToJson
// ===========================================================================
function xmlToJsonObj(xml: string): any {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xml, "text/xml");
  const errorNode = doc.querySelector("parsererror");
  if (errorNode) throw new Error("Invalid XML: " + (errorNode.textContent || ""));
  const convert = (node: Element): any => {
    const obj: any = {};
    for (const attr of Array.from(node.attributes)) {
      obj[`@${attr.name}`] = attr.value;
    }
    const children = Array.from(node.children);
    if (children.length === 0) {
      const text = node.textContent?.trim() || "";
      if (Object.keys(obj).length === 0) return text;
      if (text) obj["#text"] = text;
      return obj;
    }
    for (const child of children) {
      const childObj = convert(child);
      if (obj[child.tagName] !== undefined) {
        if (!Array.isArray(obj[child.tagName])) {
          obj[child.tagName] = [obj[child.tagName]];
        }
        obj[child.tagName].push(childObj);
      } else {
        obj[child.tagName] = childObj;
      }
    }
    return obj;
  };
  if (!doc.documentElement) throw new Error("No root element");
  return { [doc.documentElement.tagName]: convert(doc.documentElement) };
}

export const XmlToJson = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const convert = () => {
    try {
      const obj = xmlToJsonObj(input);
      setOutput(JSON.stringify(obj, null, 2));
      setError("");
      toast.success("Converted to JSON");
    } catch (e) {
      setError(String(e));
      setOutput("");
      toast.error("Conversion failed");
    }
  };

  return (
    <div className="space-y-4">
      <ToolField label="XML input">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={"<root>\n  <name>John</name>\n  <age>30</age>\n</root>"}
          className="min-h-[160px] resize-y font-mono text-sm"
        />
      </ToolField>
      <ToolToolbar>
        <Button onClick={convert} className="bg-emerald-600 hover:bg-emerald-700">
          Convert to JSON
        </Button>
      </ToolToolbar>
      {error && <InfoBanner type="warning">{error}</InfoBanner>}
      {output && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">
              JSON Output
            </Label>
            <div className="flex gap-2">
              <CopyButton text={output} />
              <DownloadButton content={output} filename="output.json" />
            </div>
          </div>
          <Textarea
            readOnly
            value={output}
            placeholder="JSON will appear here..."
            className="min-h-[200px] resize-y font-mono text-sm bg-slate-50 dark:bg-slate-950"
          />
        </div>
      )}
    </div>
  );
};

// ===========================================================================
// 7. jsonToCsv
// ===========================================================================
function flattenObject(obj: any, prefix = ""): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v !== null && typeof v === "object" && !Array.isArray(v)) {
      Object.assign(out, flattenObject(v, key));
    } else if (Array.isArray(v)) {
      out[key] = JSON.stringify(v);
    } else {
      out[key] = String(v ?? "");
    }
  }
  return out;
}
function jsonToCsvString(arr: any[]): string {
  if (!Array.isArray(arr) || arr.length === 0) return "";
  const flatRows = arr.map((item) => flattenObject(item));
  const headers = Array.from(new Set(flatRows.flatMap((r) => Object.keys(r))));
  const esc = (s: string) => {
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  const lines = [headers.join(",")];
  for (const row of flatRows) {
    lines.push(headers.map((h) => esc(row[h] ?? "")).join(","));
  }
  return lines.join("\n");
}

export const JsonToCsv = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const convert = () => {
    try {
      const parsed = JSON.parse(input);
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      const csv = jsonToCsvString(arr);
      if (!csv) {
        setError("Empty array");
        setOutput("");
        return;
      }
      setOutput(csv);
      setError("");
      toast.success("Converted to CSV");
    } catch (e) {
      setError(String(e));
      setOutput("");
      toast.error("Invalid JSON");
    }
  };

  return (
    <div className="space-y-4">
      <ToolField label="JSON array input">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={'[{"name":"John","age":30},{"name":"Jane","age":25}]'}
          className="min-h-[160px] resize-y font-mono text-sm"
        />
      </ToolField>
      <ToolToolbar>
        <Button onClick={convert} className="bg-emerald-600 hover:bg-emerald-700">
          Convert to CSV
        </Button>
        {output && (
          <>
            <CopyButton text={output} />
            <DownloadButton content={output} filename="output.csv" />
          </>
        )}
      </ToolToolbar>
      {error && <InfoBanner type="warning">{error}</InfoBanner>}
      {output && (
        <Textarea
          readOnly
          value={output}
          placeholder="CSV output..."
          className="min-h-[200px] resize-y font-mono text-sm bg-slate-50 dark:bg-slate-950"
        />
      )}
    </div>
  );
};

// ===========================================================================
// 8. csvToJson
// ===========================================================================
function detectDelimiter(text: string): string {
  const firstLine = text.split("\n")[0] || "";
  const candidates = [",", ";", "\t", "|"];
  let delim = ",";
  let maxCount = 0;
  for (const c of candidates) {
    const count = firstLine.split(c).length;
    if (count > maxCount) {
      maxCount = count;
      delim = c;
    }
  }
  return delim;
}
function parseCSV(text: string): string[][] {
  const delim = detectDelimiter(text);
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (inQuotes) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
      } else if (char === delim) {
        row.push(field);
        field = "";
      } else if (char === "\n" || char === "\r") {
        if (char === "\r" && text[i + 1] === "\n") i++;
        row.push(field);
        field = "";
        if (row.length > 1 || row[0] !== "") rows.push(row);
        row = [];
      } else {
        field += char;
      }
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}
function csvToJsonString(text: string): string {
  const rows = parseCSV(text);
  if (rows.length < 1) return "[]";
  const headers = rows[0];
  const arr = rows.slice(1).map((row) => {
    const obj: any = {};
    headers.forEach((h, i) => {
      let v: any = row[i] ?? "";
      if (v !== "" && !isNaN(Number(v)) && /^-?\d+(\.\d+)?$/.test(v)) v = Number(v);
      obj[h] = v;
    });
    return obj;
  });
  return JSON.stringify(arr, null, 2);
}

export const CsvToJson = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [delim, setDelim] = useState("auto");

  const convert = () => {
    try {
      const detected = delim === "auto" ? "" : delim;
      let csv = input;
      if (detected) {
        // force delimiter by normalizing
        csv = input.replace(new RegExp(`[${detected === "\\t" ? "\t" : delim}]`, "g"), ",");
      }
      setOutput(csvToJsonString(csv));
      setError("");
      toast.success("Converted to JSON");
    } catch (e) {
      setError(String(e));
      setOutput("");
      toast.error("Conversion failed");
    }
  };

  return (
    <div className="space-y-4">
      <ToolField label="CSV input">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={"name,age\nJohn,30\nJane,25"}
          className="min-h-[160px] resize-y font-mono text-sm"
        />
      </ToolField>
      <div className="flex flex-wrap gap-3 items-end">
        <div className="w-48">
          <ToolField label="Delimiter">
            <Select value={delim} onValueChange={setDelim}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="auto">Auto-detect</SelectItem>
                <SelectItem value=",">Comma (,)</SelectItem>
                <SelectItem value=";">Semicolon (;)</SelectItem>
                <SelectItem value=" ">Tab</SelectItem>
                <SelectItem value="|">Pipe (|)</SelectItem>
              </SelectContent>
            </Select>
          </ToolField>
        </div>
        <Button onClick={convert} className="bg-emerald-600 hover:bg-emerald-700">
          Convert to JSON
        </Button>
        {output && (
          <>
            <CopyButton text={output} />
            <DownloadButton content={output} filename="output.json" />
          </>
        )}
      </div>
      {error && <InfoBanner type="warning">{error}</InfoBanner>}
      {output && (
        <Textarea
          readOnly
          value={output}
          placeholder="JSON output..."
          className="min-h-[200px] resize-y font-mono text-sm bg-slate-50 dark:bg-slate-950"
        />
      )}
    </div>
  );
};

// ===========================================================================
// 9. baseConverter
// ===========================================================================
export const BaseConverter = () => {
  const [value, setValue] = useState("");
  const [fromBase, setFromBase] = useState("10");

  const decimal = useMemo(() => {
    if (!value.trim()) return null;
    const base = parseInt(fromBase, 10);
    if (!base || base < 2 || base > 36) return null;
    const cleaned = value.trim().replace(/^0[xob]/i, "");
    if (!cleaned) return null;
    if (!new RegExp(`^[0-9a-zA-Z]{1,}$`).test(cleaned)) return null;
    const dec = parseInt(cleaned, base);
    if (isNaN(dec)) return null;
    return dec;
  }, [value, fromBase]);

  const bases = [
    { label: "Binary", base: 2, prefix: "0b" },
    { label: "Octal", base: 8, prefix: "0o" },
    { label: "Decimal", base: 10, prefix: "" },
    { label: "Hexadecimal", base: 16, prefix: "0x" },
  ];

  return (
    <div className="space-y-4">
      <Card className={cn(cardClass, "grid gap-3 sm:grid-cols-2")}>
        <ToolField label="Number to convert">
          <Input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. 255 or FF"
            className="font-mono"
          />
        </ToolField>
        <ToolField label="From base (2-36)">
          <Select value={fromBase} onValueChange={setFromBase}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2">Binary (2)</SelectItem>
              <SelectItem value="8">Octal (8)</SelectItem>
              <SelectItem value="10">Decimal (10)</SelectItem>
              <SelectItem value="16">Hexadecimal (16)</SelectItem>
              <SelectItem value="3">Base 3</SelectItem>
              <SelectItem value="4">Base 4</SelectItem>
              <SelectItem value="5">Base 5</SelectItem>
              <SelectItem value="6">Base 6</SelectItem>
              <SelectItem value="7">Base 7</SelectItem>
              <SelectItem value="9">Base 9</SelectItem>
              <SelectItem value="11">Base 11</SelectItem>
              <SelectItem value="12">Base 12</SelectItem>
              <SelectItem value="20">Base 20</SelectItem>
              <SelectItem value="36">Base 36</SelectItem>
            </SelectContent>
          </Select>
        </ToolField>
      </Card>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {bases.map((b) => (
          <ToolResult
            key={b.base}
            label={b.label}
            value={decimal !== null ? `${b.prefix}${decimal.toString(b.base)}` : "—"}
          />
        ))}
      </div>
      {decimal !== null && (
        <InfoBanner type="info">
          Decimal value: <strong className="font-mono">{decimal}</strong>
        </InfoBanner>
      )}
    </div>
  );
};

// ===========================================================================
// 10. textToBinary
// ===========================================================================
function textToBin(s: string): string {
  const bytes = new TextEncoder().encode(s);
  return Array.from(bytes)
    .map((b) => b.toString(2).padStart(8, "0"))
    .join(" ");
}
function binToText(s: string): string {
  const bytes = s
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((b) => parseInt(b, 2));
  if (bytes.some((b) => isNaN(b) || b < 0 || b > 255)) throw new Error("Invalid binary");
  return new TextDecoder().decode(new Uint8Array(bytes));
}

export const TextToBinary = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [error, setError] = useState("");

  const convert = () => {
    try {
      setOutput(mode === "encode" ? textToBin(input) : binToText(input));
      setError("");
      toast.success(mode === "encode" ? "Encoded to binary" : "Decoded to text");
    } catch (e) {
      setError(String(e));
      setOutput("");
      toast.error("Conversion failed");
    }
  };

  return (
    <div className="space-y-4">
      <Tabs value={mode} onValueChange={(v) => setMode(v as "encode" | "decode")}>
        <TabsList>
          <TabsTrigger value="encode">Text → Binary</TabsTrigger>
          <TabsTrigger value="decode">Binary → Text</TabsTrigger>
        </TabsList>
      </Tabs>
      <ToolField label={mode === "encode" ? "Text input" : "Binary input"}>
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={mode === "encode" ? "Enter text..." : "01001000 01101001..."}
          className="min-h-[140px] resize-y font-mono text-sm"
        />
      </ToolField>
      <ToolToolbar>
        <Button onClick={convert} className="bg-emerald-600 hover:bg-emerald-700">
          Convert
        </Button>
      </ToolToolbar>
      {error && <InfoBanner type="warning">{error}</InfoBanner>}
      <OutputArea value={output} />
    </div>
  );
};

// ===========================================================================
// 11. asciiConverter
// ===========================================================================
export const AsciiConverter = () => {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const table = useMemo(() => {
    if (!input || mode !== "encode") return [];
    return Array.from(input).map((c) => {
      const code = c.charCodeAt(0);
      return { char: c, dec: code, hex: code.toString(16).toUpperCase().padStart(2, "0") };
    });
  }, [input, mode]);

  const convert = () => {
    try {
      if (mode === "encode") {
        const dec = Array.from(input).map((c) => c.charCodeAt(0));
        setOutput(dec.join(" "));
      } else {
        const nums = input.trim().split(/[\s,]+/).filter(Boolean).map((n) => parseInt(n, 10));
        if (nums.some((n) => isNaN(n))) throw new Error("Invalid number");
        setOutput(nums.map((n) => String.fromCharCode(n)).join(""));
      }
      setError("");
      toast.success("Converted");
    } catch (e) {
      setError(String(e));
      setOutput("");
    }
  };

  return (
    <div className="space-y-4">
      <Tabs value={mode} onValueChange={(v) => setMode(v as "encode" | "decode")}>
        <TabsList>
          <TabsTrigger value="encode">Text → ASCII</TabsTrigger>
          <TabsTrigger value="decode">ASCII → Text</TabsTrigger>
        </TabsList>
      </Tabs>
      <ToolField label={mode === "encode" ? "Text input" : "ASCII codes (space or comma separated)"}>
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={mode === "encode" ? "Hello" : "72 101 108 108 111"}
          className="min-h-[120px] resize-y font-mono text-sm"
        />
      </ToolField>
      <ToolToolbar>
        <Button onClick={convert} className="bg-emerald-600 hover:bg-emerald-700">
          Convert
        </Button>
      </ToolToolbar>
      {error && <InfoBanner type="warning">{error}</InfoBanner>}
      {mode === "encode" && table.length > 0 && (
        <Card className={cn(cardClass, "max-h-64 overflow-y-auto")}>
          <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-3">
            {table.map((row, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-1.5 text-sm dark:border-slate-800"
              >
                <span className="font-mono text-base w-6 text-center">
                  {row.char === " " ? "␣" : row.char === "\n" ? "↵" : row.char}
                </span>
                <span className="font-mono text-emerald-700 dark:text-emerald-400">
                  DEC: {row.dec}
                </span>
                <span className="font-mono text-slate-500">HEX: {row.hex}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
      <OutputArea value={output} />
    </div>
  );
};

// ===========================================================================
// 12. base64Converter
// ===========================================================================
function encodeBase64(s: string): string {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
}
function decodeBase64(s: string): string {
  const bin = atob(s.trim());
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export const Base64Converter = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [error, setError] = useState("");

  const convert = () => {
    try {
      setOutput(mode === "encode" ? encodeBase64(input) : decodeBase64(input));
      setError("");
      toast.success(mode === "encode" ? "Encoded to Base64" : "Decoded from Base64");
    } catch {
      setError("Invalid input for " + (mode === "encode" ? "encoding" : "decoding"));
      setOutput("");
      toast.error("Conversion failed");
    }
  };

  return (
    <div className="space-y-4">
      <Tabs value={mode} onValueChange={(v) => setMode(v as "encode" | "decode")}>
        <TabsList>
          <TabsTrigger value="encode">Encode</TabsTrigger>
          <TabsTrigger value="decode">Decode</TabsTrigger>
        </TabsList>
      </Tabs>
      <ToolField label={mode === "encode" ? "Plain text" : "Base64 string"}>
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={mode === "encode" ? "Hello, World!" : "SGVsbG8sIFdvcmxkIQ=="}
          className="min-h-[140px] resize-y font-mono text-sm"
        />
      </ToolField>
      <ToolToolbar>
        <Button onClick={convert} className="bg-emerald-600 hover:bg-emerald-700">
          {mode === "encode" ? "Encode" : "Decode"}
        </Button>
      </ToolToolbar>
      {error && <InfoBanner type="warning">{error}</InfoBanner>}
      <OutputArea value={output} />
    </div>
  );
};

// ===========================================================================
// 13. urlEncoder
// ===========================================================================
export const UrlEncoder = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const convert = (source = input, targetMode = mode) => {
    if (!source.trim()) {
      setOutput("");
      setError("");
      return;
    }
    try {
      setOutput(targetMode === "encode" ? encodeURIComponent(source) : decodeURIComponent(source));
      setError("");
      toast.success(targetMode === "encode" ? "URL encoded" : "URL decoded");
    } catch {
      setError("Invalid URL encoding. Check for incomplete % escape sequences.");
      setOutput("");
      toast.error("Conversion failed");
    }
  };

  const handleSample = () => {
    const sample =
      mode === "encode"
        ? "https://example.com/search?q=hello world&category=tools"
        : "https%3A%2F%2Fexample.com%2Fsearch%3Fq%3Dhello%20world%26category%3Dtools";
    setInput(sample);
    convert(sample, mode);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (!text) {
        toast.info("Clipboard is empty.");
        return;
      }
      setInput(text);
      setError("");
      toast.success("Pasted from clipboard");
    } catch {
      toast.error("Clipboard access denied. Paste directly with Ctrl+V.");
    }
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setError("");
    setCopied(false);
  };

  const handleSwap = () => {
    const nextMode = mode === "encode" ? "decode" : "encode";
    const nextInput = output || input;
    setMode(nextMode);
    setInput(nextInput);
    setOutput("");
    setError("");
    setCopied(false);
    if (nextInput.trim()) convert(nextInput, nextMode);
  };

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      toast.success("Copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy to clipboard.");
    }
  };

  const actionBtnCls =
    "inline-flex h-7 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-600 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/[0.16] dark:hover:bg-white/[0.08] dark:hover:text-white";

  return (
    <div className="space-y-4">
      {/* Compact segmented mode switch */}
      <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100/90 p-1 dark:border-white/[0.08] dark:bg-white/[0.04]">
        {(["encode", "decode"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setError("");
              setCopied(false);
            }}
            aria-pressed={mode === m}
            className={cn(
              "rounded-lg px-4 py-1.5 text-xs font-semibold capitalize transition-all",
              mode === m
                ? "bg-emerald-600 text-white shadow-xs dark:bg-emerald-500 dark:text-slate-950"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            )}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Input area */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label
            htmlFor="url-encoder-input"
            className="text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            {mode === "encode" ? "Plain URL / Text" : "Encoded URL / Text"}
          </Label>
          <div className="flex flex-wrap items-center gap-1.5">
            <button type="button" onClick={handleSample} className={actionBtnCls}>
              <Zap className="h-3 w-3 text-amber-500" />
              Sample
            </button>
            <button type="button" onClick={handlePaste} className={actionBtnCls}>
              <ClipboardPaste className="h-3 w-3" />
              Paste
            </button>
            <button type="button" onClick={handleClear} className={actionBtnCls}>
              <X className="h-3 w-3" />
              Clear
            </button>
          </div>
        </div>
        <Textarea
          id="url-encoder-input"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            if (error) setError("");
          }}
          placeholder={
            mode === "encode"
              ? "https://example.com/search?q=hello world&category=tools"
              : "https%3A%2F%2Fexample.com%2Fsearch%3Fq%3Dhello%20world%26category%3Dtools"
          }
          className="min-h-[140px] resize-y rounded-xl border-slate-200 bg-slate-50/70 font-mono text-sm leading-relaxed focus-visible:border-emerald-500 focus-visible:ring-emerald-500/20 dark:border-white/[0.08] dark:bg-[#081217]"
        />
      </div>

      {/* Primary action row */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <Button
          type="button"
          onClick={() => convert()}
          className="h-10 gap-2 rounded-xl bg-emerald-600 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
        >
          <ArrowLeftRight className="h-4 w-4" />
          {mode === "encode" ? "Encode URL" : "Decode URL"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={handleSwap}
          className="h-10 gap-2 rounded-xl border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-white/[0.1] dark:bg-white/[0.03] dark:text-slate-200 dark:hover:bg-white/[0.07]"
        >
          <RefreshCw className="h-4 w-4" />
          Swap Input/Output
        </Button>
      </div>

      {error && <InfoBanner type="warning">{error}</InfoBanner>}

      {/* Output area */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Label
            htmlFor="url-encoder-output"
            className="text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            {mode === "encode" ? "Encoded Output" : "Decoded Output"}
          </Label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!output}
              className={cn(
                actionBtnCls,
                "disabled:cursor-not-allowed disabled:opacity-50"
              )}
            >
              {copied ? (
                <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              {copied ? "Copied!" : "Copy"}
            </button>
            {output && (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300">
                <CheckCircle2 className="h-3 w-3" />
                Ready
              </span>
            )}
          </div>
        </div>
        <Textarea
          id="url-encoder-output"
          readOnly
          value={output}
          placeholder="Your result will appear here..."
          className="min-h-[120px] resize-y rounded-xl border-slate-200 bg-slate-50/70 font-mono text-sm leading-relaxed dark:border-white/[0.08] dark:bg-[#081217]"
        />
      </div>
    </div>
  );
};

// ===========================================================================
// 14. htmlEncoder
// ===========================================================================
function encodeHTML(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
function decodeHTML(s: string): string {
  const txt = document.createElement("textarea");
  txt.innerHTML = s;
  return txt.value;
}

export const HtmlEncoder = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");

  const convert = () => {
    setOutput(mode === "encode" ? encodeHTML(input) : decodeHTML(input));
    toast.success(mode === "encode" ? "HTML encoded" : "HTML decoded");
  };

  return (
    <div className="space-y-4">
      <Tabs value={mode} onValueChange={(v) => setMode(v as "encode" | "decode")}>
        <TabsList>
          <TabsTrigger value="encode">Encode</TabsTrigger>
          <TabsTrigger value="decode">Decode</TabsTrigger>
        </TabsList>
      </Tabs>
      <ToolField label={mode === "encode" ? "Plain text" : "HTML encoded"}>
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={mode === "encode" ? '<div class="hello">&</div>' : "&lt;div&gt;"}
          className="min-h-[120px] resize-y font-mono text-sm"
        />
      </ToolField>
      <ToolToolbar>
        <Button onClick={convert} className="bg-emerald-600 hover:bg-emerald-700">
          {mode === "encode" ? "Encode" : "Decode"}
        </Button>
      </ToolToolbar>
      <OutputArea value={output} />
    </div>
  );
};

// ===========================================================================
// 15. colorConverter
// ===========================================================================
function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const m = hex
    .replace("#", "")
    .match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  if (!m) return null;
  return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) };
}
function rgbToHsl(r: number, g: number, b: number) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b);
  let h = 0,
    s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}
function rgbToHsv(r: number, g: number, b: number) {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    switch (max) {
      case r:
        h = ((g - b) / d) % 6;
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : Math.round((d / max) * 100);
  const v = Math.round(max * 100);
  return { h, s, v };
}

export const ColorConverter = () => {
  const [color, setColor] = useState("#10b981");

  const rgb = useMemo(() => hexToRgb(color) || { r: 0, g: 0, b: 0 }, [color]);
  const hsl = useMemo(() => rgbToHsl(rgb.r, rgb.g, rgb.b), [rgb]);
  const hsv = useMemo(() => rgbToHsv(rgb.r, rgb.g, rgb.b), [rgb]);

  const rgbStr = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  const hslStr = `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
  const hsvStr = `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)`;

  const values = [
    { label: "HEX", value: color.toUpperCase() },
    { label: "RGB", value: rgbStr },
    { label: "HSL", value: hslStr },
    { label: "HSV", value: hsvStr },
  ];

  return (
    <div className="space-y-4">
      <Card className={cn(cardClass, "grid gap-4 sm:grid-cols-[auto_1fr]")}>
        <div className="flex flex-col items-center gap-2">
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="h-24 w-24 cursor-pointer rounded-lg border border-slate-300 dark:border-slate-700"
          />
          <span className="text-xs text-slate-500">Color picker</span>
        </div>
        <div className="space-y-3">
          <ToolField label="HEX value">
            <Input
              value={color}
              onChange={(e) => {
                let v = e.target.value;
                if (!v.startsWith("#")) v = "#" + v;
                setColor(v);
              }}
              placeholder="#10b981"
              className="font-mono"
            />
          </ToolField>
          <div
            className="h-20 w-full rounded-lg border border-slate-200 dark:border-slate-700"
            style={{ backgroundColor: color }}
          />
        </div>
      </Card>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v) => (
          <div
            key={v.label}
            className="rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-4 dark:border-emerald-900 dark:from-emerald-950/30 dark:to-teal-950/30"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                {v.label}
              </p>
              <CopyButton text={v.value} label="" />
            </div>
            <p className="mt-1 break-all font-mono text-sm font-bold text-slate-900 dark:text-white">
              {v.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

// ===========================================================================
// 16. markdownToHtml
// ===========================================================================
function mdToHtml(md: string): string {
  const lines = md.split("\n");
  const html: string[] = [];
  let inList = false,
    inCodeBlock = false,
    inQuote = false;
  let codeContent: string[] = [];

  const inline = (s: string) => {
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/`([^`]+)`/g, '<code class="bg-slate-100 dark:bg-slate-800 px-1 rounded">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>")
      .replace(
        /\[([^\]]+)\]\(([^)]+)\)/g,
        '<a href="$2" class="text-emerald-600 underline">$1</a>',
      );
  };
  const closeList = () => {
    if (inList) {
      html.push("</ul>");
      inList = false;
    }
  };
  const closeQuote = () => {
    if (inQuote) {
      html.push("</blockquote>");
      inQuote = false;
    }
  };

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      if (inCodeBlock) {
        html.push(
          `<pre class="bg-slate-900 text-slate-100 p-3 rounded-lg overflow-x-auto"><code>${codeContent
            .join("\n")
            .replace(/</g, "&lt;")}</code></pre>`,
        );
        codeContent = [];
        inCodeBlock = false;
      } else {
        closeList();
        closeQuote();
        inCodeBlock = true;
      }
      continue;
    }
    if (inCodeBlock) {
      codeContent.push(line);
      continue;
    }
    const trimmed = line.trim();
    if (/^#{1,6}\s/.test(trimmed)) {
      closeList();
      closeQuote();
      const level = (trimmed.match(/^#+/) || ["#"])[0].length;
      const text = trimmed.replace(/^#+\s/, "");
      html.push(`<h${level} class="font-bold mt-3 mb-1">${inline(text)}</h${level}>`);
    } else if (/^[-*]\s/.test(trimmed)) {
      closeQuote();
      if (!inList) {
        html.push('<ul class="list-disc pl-6 my-2 space-y-1">');
        inList = true;
      }
      html.push(`<li>${inline(trimmed.replace(/^[-*]\s/, ""))}</li>`);
    } else if (/^>\s/.test(trimmed)) {
      closeList();
      if (!inQuote) {
        html.push(
          '<blockquote class="border-l-4 border-emerald-400 pl-3 italic text-slate-600 my-2">',
        );
        inQuote = true;
      }
      html.push(`<p>${inline(trimmed.replace(/^>\s/, ""))}</p>`);
    } else if (trimmed === "") {
      closeList();
      closeQuote();
    } else {
      closeList();
      closeQuote();
      html.push(`<p class="my-1">${inline(trimmed)}</p>`);
    }
  }
  closeList();
  closeQuote();
  if (inCodeBlock) {
    html.push(
      `<pre class="bg-slate-900 text-slate-100 p-3 rounded-lg overflow-x-auto"><code>${codeContent
        .join("\n")
        .replace(/</g, "&lt;")}</code></pre>`,
    );
  }
  return html.join("\n");
}

export const MarkdownToHtml = () => {
  const [md, setMd] = useState("# Hello World\n\nThis is **bold** and *italic*.\n\n- Item 1\n- Item 2\n\n> A quote\n\n[Link](https://example.com)\n\n```\ncode block\n```");

  const html = useMemo(() => mdToHtml(md), [md]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <ToolField label="Markdown input">
          <Textarea
            value={md}
            onChange={(e) => setMd(e.target.value)}
            className="min-h-[320px] resize-y font-mono text-sm"
          />
        </ToolField>
        <ToolField label="Live preview">
          <div
            className="prose prose-sm max-w-none min-h-[320px] overflow-y-auto rounded-md border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </ToolField>
      </div>
      <ToolField label="Generated HTML source">
        <Textarea
          readOnly
          value={html}
          className="min-h-[120px] resize-y font-mono text-xs bg-slate-50 dark:bg-slate-950"
        />
      </ToolField>
      <ToolToolbar>
        <CopyButton text={html} label="Copy HTML" />
        <DownloadButton content={html} filename="output.html" />
      </ToolToolbar>
    </div>
  );
};

// ===========================================================================
// 17. hashGenerator
// ===========================================================================
export const HashGenerator = () => {
  const [text, setText] = useState("");
  const [hashes, setHashes] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!text) {
      toast.error("Please enter some text");
      return;
    }
    setLoading(true);
    try {
      const [md5h, sha1, sha256, sha512] = await Promise.all([
        Promise.resolve(md5(text)),
        shaHash("SHA-1", text),
        shaHash("SHA-256", text),
        shaHash("SHA-512", text),
      ]);
      setHashes({ MD5: md5h, "SHA-1": sha1, "SHA-256": sha256, "SHA-512": sha512 });
      toast.success("Hashes generated");
    } catch {
      toast.error("Failed to generate hashes");
    } finally {
      setLoading(false);
    }
  };

  const order = ["MD5", "SHA-1", "SHA-256", "SHA-512"];

  return (
    <div className="space-y-4">
      <ToolField label="Text to hash">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text to hash..."
          className="min-h-[120px] resize-y"
        />
      </ToolField>
      <ToolToolbar>
        <Button
          onClick={generate}
          disabled={loading}
          className="bg-emerald-600 hover:bg-emerald-700 gap-1.5"
        >
          {loading ? (
            <RefreshCw className="h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="h-4 w-4" />
          )}
          Generate Hashes
        </Button>
      </ToolToolbar>
      <div className="space-y-3">
        {order.map((algo) => (
          <Card key={algo} className={cardClass}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {algo}
                </p>
                <p className="mt-1 break-all font-mono text-sm text-slate-900 dark:text-white">
                  {hashes[algo] || "—"}
                </p>
              </div>
              {hashes[algo] && <CopyButton text={hashes[algo]} label="" />}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ===========================================================================
// 18. jwtDecoder
// ===========================================================================
function base64UrlDecode(s: string): string {
  s = s.replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  const bin = atob(s);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export const JwtDecoder = () => {
  const [token, setToken] = useState("");
  const [decoded, setDecoded] = useState<{
    header: any;
    payload: any;
    signature: string;
    expired: boolean;
    expDate: Date | null;
  } | null>(null);
  const [error, setError] = useState("");

  const decode = () => {
    setError("");
    try {
      const parts = token.trim().split(".");
      if (parts.length !== 3) throw new Error("JWT must have 3 parts separated by dots");
      const header = JSON.parse(base64UrlDecode(parts[0]));
      const payload = JSON.parse(base64UrlDecode(parts[1]));
      const expDate = payload.exp ? new Date(payload.exp * 1000) : null;
      const expired = payload.exp ? payload.exp * 1000 < Date.now() : false;
      setDecoded({ header, payload, signature: parts[2], expired, expDate });
      toast.success("JWT decoded");
    } catch (e) {
      setError(String(e));
      setDecoded(null);
      toast.error("Invalid JWT");
    }
  };

  return (
    <div className="space-y-4">
      <ToolField label="JWT token">
        <Textarea
          value={token}
          onChange={(e) => setToken(e.target.value)}
          placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
          className="min-h-[100px] resize-y font-mono text-xs"
        />
      </ToolField>
      <ToolToolbar>
        <Button onClick={decode} className="bg-emerald-600 hover:bg-emerald-700">
          Decode JWT
        </Button>
      </ToolToolbar>
      {error && <InfoBanner type="warning">{error}</InfoBanner>}
      {decoded && (
        <div className="space-y-3">
          <Card className={cn(cardClass, "border-rose-200 bg-rose-50 dark:border-rose-900 dark:bg-rose-950/30")}>
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                  Signature
                </p>
                <p className="mt-1 break-all font-mono text-xs text-slate-700 dark:text-slate-300">
                  {decoded.signature}
                </p>
              </div>
            </div>
          </Card>
          <Card className={cn(cardClass, "border-purple-200 bg-purple-50 dark:border-purple-900 dark:bg-purple-950/30")}>
            <p className="text-xs font-semibold uppercase tracking-wider text-purple-700 dark:text-purple-400">
              Header
            </p>
            <pre className="mt-1 overflow-x-auto font-mono text-xs text-slate-800 dark:text-slate-200">
              {JSON.stringify(decoded.header, null, 2)}
            </pre>
          </Card>
          <Card className={cn(cardClass, "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30")}>
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Payload
              </p>
              {decoded.expDate && (
                <Badge
                  className={
                    decoded.expired
                      ? "bg-rose-100 text-rose-700 dark:bg-rose-900 dark:text-rose-300"
                      : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300"
                  }
                >
                  {decoded.expired ? "EXPIRED" : "VALID"}
                </Badge>
              )}
            </div>
            <pre className="mt-1 overflow-x-auto font-mono text-xs text-slate-800 dark:text-slate-200">
              {JSON.stringify(decoded.payload, null, 2)}
            </pre>
            {decoded.expDate && (
              <p className="mt-2 text-xs text-slate-500">
                Expires: {decoded.expDate.toLocaleString()}
              </p>
            )}
          </Card>
        </div>
      )}
    </div>
  );
};

// ===========================================================================
// 19. regexTester
// ===========================================================================
function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export const RegexTester = () => {
  const [pattern, setPattern] = useState("");
  const [flagG, setFlagG] = useState(true);
  const [flagI, setFlagI] = useState(false);
  const [flagM, setFlagM] = useState(false);
  const [flagS, setFlagS] = useState(false);
  const [testStr, setTestStr] = useState("");
  const [replaceStr, setReplaceStr] = useState("");

  const flags = `${flagG ? "g" : ""}${flagI ? "i" : ""}${flagM ? "m" : ""}${flagS ? "s" : ""}`;

  const { matches, highlighted, error } = useMemo(() => {
    if (!pattern) return { matches: [] as any[], highlighted: escapeHtml(testStr), error: "" };
    try {
      const re = new RegExp(pattern, flags);
      const ms: { match: string; index: number; groups: string[] }[] = [];
      if (flagG) {
        let m: RegExpExecArray | null;
        const reCopy = new RegExp(pattern, flags);
        while ((m = reCopy.exec(testStr)) !== null) {
          ms.push({ match: m[0], index: m.index, groups: m.slice(1) });
          if (m.index === reCopy.lastIndex) reCopy.lastIndex++;
        }
      } else {
        const m = re.exec(testStr);
        if (m) ms.push({ match: m[0], index: m.index, groups: m.slice(1) });
      }
      let hl = "";
      let lastIdx = 0;
      for (const match of ms) {
        hl += escapeHtml(testStr.slice(lastIdx, match.index));
        hl += `<mark class="bg-emerald-200 dark:bg-emerald-800 text-emerald-900 dark:text-emerald-100 rounded px-0.5">${escapeHtml(
          match.match,
        )}</mark>`;
        lastIdx = match.index + match.match.length;
      }
      hl += escapeHtml(testStr.slice(lastIdx));
      return { matches: ms, highlighted: hl, error: "" };
    } catch (e) {
      return { matches: [] as any[], highlighted: escapeHtml(testStr), error: String(e) };
    }
  }, [pattern, flags, flagG, testStr]);

  const replaced = useMemo(() => {
    if (!pattern || !replaceStr) return "";
    try {
      const re = new RegExp(pattern, flags);
      return testStr.replace(re, replaceStr);
    } catch {
      return "";
    }
  }, [pattern, flags, testStr, replaceStr]);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <ToolField label="Regular expression">
          <Input
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="\b\w+@\w+\.\w+\b"
            className="font-mono"
          />
        </ToolField>
        <ToolField label="Replacement (optional)">
          <Input
            value={replaceStr}
            onChange={(e) => setReplaceStr(e.target.value)}
            placeholder="[$1]"
            className="font-mono"
          />
        </ToolField>
      </div>
      <div className="flex flex-wrap gap-4">
        {[
          { label: "g (global)", val: flagG, set: setFlagG },
          { label: "i (ignore case)", val: flagI, set: setFlagI },
          { label: "m (multiline)", val: flagM, set: setFlagM },
          { label: "s (dotall)", val: flagS, set: setFlagS },
        ].map((f) => (
          <div key={f.label} className="flex items-center gap-2">
            <Checkbox checked={f.val} onCheckedChange={(v) => f.set(!!v)} />
            <Label className="text-sm">{f.label}</Label>
          </div>
        ))}
      </div>
      <ToolField label="Test string">
        <Textarea
          value={testStr}
          onChange={(e) => setTestStr(e.target.value)}
          placeholder="Enter text to test..."
          className="min-h-[120px] resize-y font-mono text-sm"
        />
      </ToolField>
      {error && <InfoBanner type="warning">{error}</InfoBanner>}
      <ToolResult label="Matches Found" value={matches.length} />
      <ToolField label="Highlighted matches">
        <div
          className="min-h-[80px] rounded-md border border-slate-200 bg-white p-3 font-mono text-sm whitespace-pre-wrap break-all dark:border-slate-800 dark:bg-slate-950"
          dangerouslySetInnerHTML={{ __html: highlighted || "<span class='text-slate-400'>No input</span>" }}
        />
      </ToolField>
      {matches.length > 0 && (
        <ToolField label="Match details">
          <div className="max-h-64 space-y-2 overflow-y-auto">
            {matches.map((m, i) => (
              <div
                key={i}
                className="rounded-lg border border-slate-200 p-2 text-xs dark:border-slate-800"
              >
                <div className="font-mono text-emerald-700 dark:text-emerald-400">
                  #{i + 1} @ index {m.index}: "{m.match}"
                </div>
                {m.groups.length > 0 && (
                  <div className="mt-1 text-slate-500">
                    Groups: {m.groups.map((g, j) => `[${j + 1}]="${g}"`).join(" ")}
                  </div>
                )}
              </div>
            ))}
          </div>
        </ToolField>
      )}
      {replaced && (
        <ToolField label="Replace result">
          <Textarea
            readOnly
            value={replaced}
            className="min-h-[100px] resize-y font-mono text-sm bg-slate-50 dark:bg-slate-950"
          />
        </ToolField>
      )}
    </div>
  );
};

// ===========================================================================
// 20. gradientGenerator
// ===========================================================================
export const GradientGenerator = () => {
  const [type, setType] = useState<"linear" | "radial">("linear");
  const [angle, setAngle] = useState("90");
  const [colors, setColors] = useState(["#10b981", "#3b82f6", "#f59e0b"]);

  const css = useMemo(() => {
    const stops = colors.join(", ");
    if (type === "linear") return `linear-gradient(${angle}deg, ${stops})`;
    return `radial-gradient(circle, ${stops})`;
  }, [type, angle, colors]);

  const updateColor = (i: number, v: string) => {
    const next = [...colors];
    next[i] = v;
    setColors(next);
  };
  const addColor = () => colors.length < 5 && setColors([...colors, "#ffffff"]);
  const removeColor = (i: number) => colors.length > 2 && setColors(colors.filter((_, idx) => idx !== i));

  return (
    <div className="space-y-4">
      <div
        className="h-48 w-full rounded-xl border border-slate-200 dark:border-slate-800"
        style={{ background: css }}
      />
      <Card className={cn(cardClass, "space-y-4")}>
        <div className="grid gap-3 sm:grid-cols-2">
          <ToolField label="Gradient type">
            <Select value={type} onValueChange={(v) => setType(v as "linear" | "radial")}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="linear">Linear</SelectItem>
                <SelectItem value="radial">Radial</SelectItem>
              </SelectContent>
            </Select>
          </ToolField>
          {type === "linear" && (
            <NumberInput label="Angle (degrees)" value={angle} onChange={setAngle} min={0} max={360} suffix="°" />
          )}
        </div>
        <div className="space-y-2">
          <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">
            Color stops ({colors.length})
          </Label>
          <div className="flex flex-wrap gap-3">
            {colors.map((c, i) => (
              <div
                key={i}
                className="flex items-center gap-2 rounded-lg border border-slate-200 p-2 dark:border-slate-800"
              >
                <input
                  type="color"
                  value={c}
                  onChange={(e) => updateColor(i, e.target.value)}
                  className="h-8 w-8 cursor-pointer rounded border-0 bg-transparent"
                />
                <span className="font-mono text-xs uppercase">{c}</span>
                {colors.length > 2 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeColor(i)}
                    className="h-6 px-2 text-xs"
                  >
                    ✕
                  </Button>
                )}
              </div>
            ))}
            {colors.length < 5 && (
              <Button variant="outline" size="sm" onClick={addColor} className="gap-1.5 self-center">
                <Plus className="h-4 w-4" /> Add
              </Button>
            )}
          </div>
        </div>
      </Card>
      <ToolField label="CSS code">
        <Textarea
          readOnly
          value={`background: ${css};`}
          className="min-h-[80px] resize-y font-mono text-sm bg-slate-50 dark:bg-slate-950"
        />
      </ToolField>
      <ToolToolbar>
        <CopyButton text={`background: ${css};`} label="Copy CSS" />
      </ToolToolbar>
    </div>
  );
};

// ===========================================================================
// 21. uuidGenerator
// ===========================================================================
function uuidv4(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export const UuidGenerator = () => {
  const [count, setCount] = useState("1");
  const [uppercase, setUppercase] = useState(false);
  const [hyphens, setHyphens] = useState(true);
  const [uuids, setUuids] = useState<string[]>([]);

  const generate = () => {
    const n = Math.max(1, Math.min(100, parseInt(count, 10) || 1));
    const list = Array.from({ length: n }, () => {
      let u = uuidv4();
      if (!hyphens) u = u.replace(/-/g, "");
      if (uppercase) u = u.toUpperCase();
      return u;
    });
    setUuids(list);
    toast.success(`Generated ${n} UUID${n > 1 ? "s" : ""}`);
  };

  return (
    <div className="space-y-4">
      <Card className={cn(cardClass, "grid gap-3 sm:grid-cols-3")}>
        <NumberInput label="Quantity (1-100)" value={count} onChange={setCount} min={1} max={100} />
        <ToolField label="Uppercase">
          <div className="flex items-center gap-2 h-9">
            <Switch checked={uppercase} onCheckedChange={setUppercase} />
            <span className="text-sm text-slate-500">{uppercase ? "Yes" : "No"}</span>
          </div>
        </ToolField>
        <ToolField label="Hyphens">
          <div className="flex items-center gap-2 h-9">
            <Switch checked={hyphens} onCheckedChange={setHyphens} />
            <span className="text-sm text-slate-500">{hyphens ? "Yes" : "No"}</span>
          </div>
        </ToolField>
      </Card>
      <ToolToolbar>
        <Button onClick={generate} className="bg-emerald-600 hover:bg-emerald-700 gap-1.5">
          <RefreshCw className="h-4 w-4" /> Generate
        </Button>
        {uuids.length > 0 && (
          <CopyButton text={uuids.join("\n")} label="Copy All" />
        )}
      </ToolToolbar>
      {uuids.length > 0 && (
        <Card className={cn(cardClass, "max-h-96 overflow-y-auto space-y-1")}>
          {uuids.map((u, i) => (
            <div
              key={i}
              className="flex items-center justify-between gap-2 rounded-md border border-slate-200 px-3 py-1.5 dark:border-slate-800"
            >
              <span className="font-mono text-xs text-slate-700 dark:text-slate-300 break-all">
                {u}
              </span>
              <CopyButton text={u} label="" />
            </div>
          ))}
        </Card>
      )}
    </div>
  );
};

// ===========================================================================
// 22. htmlBoilerplate
// ===========================================================================
export const HtmlBoilerplate = () => {
  const [title, setTitle] = useState("My Website");
  const [lang, setLang] = useState("en");
  const [viewport, setViewport] = useState(true);
  const [favicon, setFavicon] = useState(true);
  const [css, setCss] = useState(true);
  const [js, setJs] = useState(true);
  const [description, setDescription] = useState("");

  const output = useMemo(() => {
    const lines = ["<!DOCTYPE html>", `<html lang="${lang}">`, "<head>", '  <meta charset="UTF-8">'];
    if (viewport) lines.push('  <meta name="viewport" content="width=device-width, initial-scale=1.0">');
    if (description) lines.push(`  <meta name="description" content="${description}">`);
    if (favicon) lines.push('  <link rel="icon" type="image/x-icon" href="favicon.ico">');
    lines.push(`  <title>${title}</title>`);
    if (css) lines.push('  <link rel="stylesheet" href="style.css">');
    lines.push("</head>", "<body>", "  <h1>Hello, World!</h1>");
    if (js) lines.push('  <script src="script.js"></script>');
    lines.push("</body>", "</html>");
    return lines.join("\n");
  }, [title, lang, viewport, favicon, css, js, description]);

  return (
    <div className="space-y-4">
      <Card className={cn(cardClass, "grid gap-3 sm:grid-cols-2")}>
        <ToolField label="Title">
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        </ToolField>
        <ToolField label="Language">
          <Input value={lang} onChange={(e) => setLang(e.target.value)} placeholder="en" />
        </ToolField>
        <ToolField label="Meta description (optional)">
          <Input value={description} onChange={(e) => setDescription(e.target.value)} />
        </ToolField>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2">
            <Checkbox checked={viewport} onCheckedChange={(v) => setViewport(!!v)} id="vp" />
            <Label htmlFor="vp" className="text-sm">Viewport meta</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox checked={favicon} onCheckedChange={(v) => setFavicon(!!v)} id="fav" />
            <Label htmlFor="fav" className="text-sm">Favicon</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox checked={css} onCheckedChange={(v) => setCss(!!v)} id="css" />
            <Label htmlFor="css" className="text-sm">Link CSS</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox checked={js} onCheckedChange={(v) => setJs(!!v)} id="js" />
            <Label htmlFor="js" className="text-sm">Link JS</Label>
          </div>
        </div>
      </Card>
      <ToolField label="HTML output">
        <Textarea
          readOnly
          value={output}
          className="min-h-[260px] resize-y font-mono text-sm bg-slate-50 dark:bg-slate-950"
        />
      </ToolField>
      <ToolToolbar>
        <CopyButton text={output} />
        <DownloadButton content={output} filename="index.html" />
      </ToolToolbar>
    </div>
  );
};

// ===========================================================================
// 23. shadowGenerator
// ===========================================================================
export const ShadowGenerator = () => {
  const [x, setX] = useState("0");
  const [y, setY] = useState("10");
  const [blur, setBlur] = useState("20");
  const [spread, setSpread] = useState("0");
  const [color, setColor] = useState("#000000");
  const [opacity, setOpacity] = useState("25");
  const [inset, setInset] = useState(false);

  const colorWithOpacity = useMemo(() => {
    const hex = color.replace("#", "");
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${parseInt(opacity, 10) / 100})`;
  }, [color, opacity]);

  const css = `${inset ? "inset " : ""}${x}px ${y}px ${blur}px ${spread}px ${colorWithOpacity}`;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-12 dark:border-slate-800 dark:bg-slate-950">
        <div
          className="h-32 w-32 rounded-xl bg-white dark:bg-slate-800"
          style={{ boxShadow: css }}
        />
      </div>
      <Card className={cn(cardClass, "grid gap-3 sm:grid-cols-2 lg:grid-cols-3")}>
        <NumberInput label="X offset" value={x} onChange={setX} suffix="px" />
        <NumberInput label="Y offset" value={y} onChange={setY} suffix="px" />
        <NumberInput label="Blur" value={blur} onChange={setBlur} suffix="px" />
        <NumberInput label="Spread" value={spread} onChange={setSpread} suffix="px" />
        <ToolField label="Color">
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="h-9 w-12 cursor-pointer rounded border border-slate-300 dark:border-slate-700"
            />
            <Input value={color} onChange={(e) => setColor(e.target.value)} className="font-mono" />
          </div>
        </ToolField>
        <NumberInput label="Opacity" value={opacity} onChange={setOpacity} suffix="%" min={0} max={100} />
        <div className="flex items-center gap-2 sm:col-span-3">
          <Switch checked={inset} onCheckedChange={setInset} />
          <Label className="text-sm">Inset shadow</Label>
        </div>
      </Card>
      <ToolField label="CSS code">
        <Textarea
          readOnly
          value={`box-shadow: ${css};`}
          className="min-h-[80px] resize-y font-mono text-sm bg-slate-50 dark:bg-slate-950"
        />
      </ToolField>
      <ToolToolbar>
        <CopyButton text={`box-shadow: ${css};`} label="Copy CSS" />
      </ToolToolbar>
    </div>
  );
};

// ===========================================================================
// 24. cronGenerator
// ===========================================================================
function parseCronField(field: string, min: number, max: number): number[] {
  if (field === "*") return Array.from({ length: max - min + 1 }, (_, i) => i + min);
  if (field.startsWith("*/")) {
    const step = parseInt(field.slice(2), 10);
    if (!step) return [];
    return Array.from({ length: Math.floor((max - min) / step) + 1 }, (_, i) => i * step + min);
  }
  if (field.includes(",")) {
    return Array.from(new Set(field.split(",").flatMap((f) => parseCronField(f, min, max)))).sort(
      (a, b) => a - b,
    );
  }
  if (field.includes("-")) {
    const [a, b] = field.split("-").map((n) => parseInt(n, 10));
    if (isNaN(a) || isNaN(b)) return [];
    return Array.from({ length: b - a + 1 }, (_, i) => i + a);
  }
  const n = parseInt(field, 10);
  return isNaN(n) ? [] : [n];
}

function nextCronRuns(expr: string, count: number, from = new Date()): Date[] {
  const parts = expr.split(/\s+/);
  if (parts.length !== 5) return [];
  const [minF, hourF, dayF, monthF, dowF] = parts;
  const minutes = parseCronField(minF, 0, 59);
  const hours = parseCronField(hourF, 0, 23);
  const days = parseCronField(dayF, 1, 31);
  const months = parseCronField(monthF, 1, 12);
  const dows = parseCronField(dowF, 0, 6);
  if (!minutes.length || !hours.length || !days.length || !months.length || !dows.length) return [];
  const result: Date[] = [];
  const d = new Date(from.getTime());
  d.setSeconds(0, 0);
  d.setMinutes(d.getMinutes() + 1);
  let iter = 0;
  while (result.length < count && iter < 600000) {
    iter++;
    if (!months.includes(d.getMonth() + 1)) {
      d.setMonth(d.getMonth() + 1, 1);
      d.setHours(0, 0, 0, 0);
      continue;
    }
    if (!days.includes(d.getDate()) || !dows.includes(d.getDay())) {
      d.setDate(d.getDate() + 1);
      d.setHours(0, 0, 0, 0);
      continue;
    }
    if (!hours.includes(d.getHours())) {
      d.setHours(d.getHours() + 1, 0, 0, 0);
      continue;
    }
    if (!minutes.includes(d.getMinutes())) {
      d.setMinutes(d.getMinutes() + 1, 0, 0);
      continue;
    }
    result.push(new Date(d));
    d.setMinutes(d.getMinutes() + 1);
  }
  return result;
}

function describeCron(expr: string): string {
  const [minF, hourF, dayF, monthF, dowF] = expr.split(/\s+/);
  if (minF === "*" && hourF === "*" && dayF === "*" && monthF === "*" && dowF === "*")
    return "Every minute";
  if (minF === "0" && hourF === "*" && dayF === "*" && monthF === "*" && dowF === "*")
    return "Every hour at minute 0";
  if (minF === "0" && hourF === "0" && dayF === "*" && monthF === "*" && dowF === "*")
    return "Every day at midnight";
  if (minF === "0" && hourF === "0" && dayF === "*" && monthF === "*" && dowF === "0")
    return "Every Sunday at midnight";
  if (minF === "0" && hourF === "0" && dayF === "1" && monthF === "*" && dowF === "*")
    return "At midnight on day 1 of every month";
  if (minF === "0" && hourF === "0" && dayF === "1" && monthF === "1" && dowF === "*")
    return "At midnight on January 1st, every year";
  if (minF.startsWith("*/")) return `Every ${minF.slice(2)} minutes`;
  if (hourF.startsWith("*/")) return `Every ${hourF.slice(2)} hours at minute ${minF}`;
  return `At minute ${minF} past hour ${hourF}, on day ${dayF} of month ${monthF}, weekday ${dowF}`;
}

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const CronGenerator = () => {
  const [minute, setMinute] = useState("*");
  const [hour, setHour] = useState("*");
  const [day, setDay] = useState("*");
  const [month, setMonth] = useState("*");
  const [weekday, setWeekday] = useState("*");

  const expr = `${minute} ${hour} ${day} ${month} ${weekday}`;
  const description = describeCron(expr);
  const nextRuns = useMemo(() => nextCronRuns(expr, 5), [expr]);

  const presets: { label: string; expr: [string, string, string, string, string] }[] = [
    { label: "Every minute", expr: ["*", "*", "*", "*", "*"] },
    { label: "Every 5 minutes", expr: ["*/5", "*", "*", "*", "*"] },
    { label: "Every hour", expr: ["0", "*", "*", "*", "*"] },
    { label: "Daily at midnight", expr: ["0", "0", "*", "*", "*"] },
    { label: "Daily at 9am", expr: ["0", "9", "*", "*", "*"] },
    { label: "Weekly (Sunday)", expr: ["0", "0", "*", "*", "0"] },
    { label: "Monthly (1st)", expr: ["0", "0", "1", "*", "*"] },
    { label: "Yearly (Jan 1)", expr: ["0", "0", "1", "1", "*"] },
  ];

  const applyPreset = (p: [string, string, string, string, string]) => {
    setMinute(p[0]);
    setHour(p[1]);
    setDay(p[2]);
    setMonth(p[3]);
    setWeekday(p[4]);
  };

  return (
    <div className="space-y-4">
      <ToolSection title="Presets">
        <div className="flex flex-wrap gap-2">
          {presets.map((p) => (
            <ActionBtn key={p.label} onClick={() => applyPreset(p.expr)}>
              {p.label}
            </ActionBtn>
          ))}
        </div>
      </ToolSection>
      <Card className={cn(cardClass, "grid gap-3 sm:grid-cols-2 lg:grid-cols-5")}>
        <ToolField label="Minute">
          <Select value={minute} onValueChange={setMinute}>
            <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="*">Every minute</SelectItem>
              <SelectItem value="*/5">Every 5 min</SelectItem>
              <SelectItem value="*/15">Every 15 min</SelectItem>
              <SelectItem value="*/30">Every 30 min</SelectItem>
              <SelectItem value="0">0</SelectItem>
              <SelectItem value="15">15</SelectItem>
              <SelectItem value="30">30</SelectItem>
              <SelectItem value="45">45</SelectItem>
            </SelectContent>
          </Select>
        </ToolField>
        <ToolField label="Hour">
          <Select value={hour} onValueChange={setHour}>
            <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="*">Every hour</SelectItem>
              <SelectItem value="*/6">Every 6 hours</SelectItem>
              <SelectItem value="0">00:00</SelectItem>
              <SelectItem value="6">06:00</SelectItem>
              <SelectItem value="9">09:00</SelectItem>
              <SelectItem value="12">12:00</SelectItem>
              <SelectItem value="18">18:00</SelectItem>
            </SelectContent>
          </Select>
        </ToolField>
        <ToolField label="Day of month">
          <Select value={day} onValueChange={setDay}>
            <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="*">Every day</SelectItem>
              <SelectItem value="1">1st</SelectItem>
              <SelectItem value="15">15th</SelectItem>
              <SelectItem value="*/5">Every 5 days</SelectItem>
            </SelectContent>
          </Select>
        </ToolField>
        <ToolField label="Month">
          <Select value={month} onValueChange={setMonth}>
            <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="*">Every month</SelectItem>
              {MONTHS.map((m, i) => (
                <SelectItem key={i} value={String(i + 1)}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </ToolField>
        <ToolField label="Day of week">
          <Select value={weekday} onValueChange={setWeekday}>
            <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="*">Every day</SelectItem>
              {WEEKDAYS.map((w, i) => (
                <SelectItem key={i} value={String(i)}>
                  {w}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </ToolField>
      </Card>
      <ToolResult label="Cron Expression" value={expr} hint={description} />
      <ToolField label="Next 5 run times">
        <div className="space-y-1.5">
          {nextRuns.length === 0 ? (
            <p className="text-sm text-slate-500">No upcoming runs found in the next year.</p>
          ) : (
            nextRuns.map((d, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="font-mono text-emerald-700 dark:text-emerald-400">#{i + 1}</span>
                <span className="text-slate-700 dark:text-slate-300">
                  {d.toLocaleString(undefined, {
                    weekday: "short",
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            ))
          )}
        </div>
      </ToolField>
      <ToolToolbar>
        <CopyButton text={expr} label="Copy expression" />
      </ToolToolbar>
    </div>
  );
};

// ===========================================================================
// 25. metaTagGenerator
// ===========================================================================
export const MetaTagGenerator = () => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [keywords, setKeywords] = useState("");
  const [author, setAuthor] = useState("");
  const [ogTitle, setOgTitle] = useState("");
  const [ogDesc, setOgDesc] = useState("");
  const [ogImage, setOgImage] = useState("");
  const [twitterCard, setTwitterCard] = useState("summary_large_image");

  const output = useMemo(() => {
    const tags: string[] = [];
    if (title) {
      tags.push(`<title>${title}</title>`);
      tags.push(`<meta name="title" content="${title}">`);
    }
    if (desc) tags.push(`<meta name="description" content="${desc}">`);
    if (keywords) tags.push(`<meta name="keywords" content="${keywords}">`);
    if (author) tags.push(`<meta name="author" content="${author}">`);
    tags.push(`<meta name="robots" content="index, follow">`);
    tags.push('<meta charset="UTF-8">');
    tags.push('<meta name="viewport" content="width=device-width, initial-scale=1.0">');
    if (ogTitle || ogDesc || ogImage) {
      tags.push("<!-- Open Graph / Facebook -->");
      tags.push('<meta property="og:type" content="website">');
      if (ogTitle) tags.push(`<meta property="og:title" content="${ogTitle}">`);
      if (ogDesc) tags.push(`<meta property="og:description" content="${ogDesc}">`);
      if (ogImage) tags.push(`<meta property="og:image" content="${ogImage}">`);
    }
    tags.push("<!-- Twitter -->");
    tags.push(`<meta name="twitter:card" content="${twitterCard}">`);
    if (ogTitle) tags.push(`<meta name="twitter:title" content="${ogTitle}">`);
    if (ogDesc) tags.push(`<meta name="twitter:description" content="${ogDesc}">`);
    if (ogImage) tags.push(`<meta name="twitter:image" content="${ogImage}">`);
    return tags.join("\n");
  }, [title, desc, keywords, author, ogTitle, ogDesc, ogImage, twitterCard]);

  return (
    <div className="space-y-4">
      <Card className={cn(cardClass, "grid gap-3 sm:grid-cols-2")}>
        <ToolField label="Page title">
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        </ToolField>
        <ToolField label="Author">
          <Input value={author} onChange={(e) => setAuthor(e.target.value)} />
        </ToolField>
        <ToolField label="Description">
          <Input value={desc} onChange={(e) => setDesc(e.target.value)} />
        </ToolField>
        <ToolField label="Keywords (comma separated)">
          <Input value={keywords} onChange={(e) => setKeywords(e.target.value)} />
        </ToolField>
      </Card>
      <ToolSection title="Open Graph / Twitter">
        <Card className={cn(cardClass, "grid gap-3 sm:grid-cols-2")}>
          <ToolField label="og:title">
            <Input value={ogTitle} onChange={(e) => setOgTitle(e.target.value)} />
          </ToolField>
          <ToolField label="og:description">
            <Input value={ogDesc} onChange={(e) => setOgDesc(e.target.value)} />
          </ToolField>
          <ToolField label="og:image URL">
            <Input value={ogImage} onChange={(e) => setOgImage(e.target.value)} placeholder="https://..." />
          </ToolField>
          <ToolField label="Twitter card type">
            <Select value={twitterCard} onValueChange={setTwitterCard}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="summary">summary</SelectItem>
                <SelectItem value="summary_large_image">summary_large_image</SelectItem>
                <SelectItem value="app">app</SelectItem>
                <SelectItem value="player">player</SelectItem>
              </SelectContent>
            </Select>
          </ToolField>
        </Card>
      </ToolSection>
      <ToolField label="Generated meta tags">
        <Textarea
          readOnly
          value={output}
          className="min-h-[220px] resize-y font-mono text-sm bg-slate-50 dark:bg-slate-950"
        />
      </ToolField>
      <ToolToolbar>
        <CopyButton text={output} />
        <DownloadButton content={output} filename="meta-tags.html" />
      </ToolToolbar>
    </div>
  );
};

// ===========================================================================
// 26. keywordDensity
// ===========================================================================
export const KeywordDensity = () => {
  const [text, setText] = useState("");

  const analysis = useMemo(() => {
    const words = (text.toLowerCase().match(/\b[a-z']+\b/g) || emptyArr).filter(
      (w) => w.length > 2,
    );
    const total = words.length;

    const countFreq = (n: number) => {
      const phrases: Record<string, number> = {};
      for (let i = 0; i <= words.length - n; i++) {
        const phrase = words.slice(i, i + n).join(" ");
        phrases[phrase] = (phrases[phrase] || 0) + 1;
      }
      return Object.entries(phrases)
        .filter(([, c]) => c > 1)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 20)
        .map(([phrase, count]) => ({
          phrase,
          count,
          density: total > 0 ? ((count / total) * 100).toFixed(2) : "0",
        }));
    };

    return { total, words1: countFreq(1), words2: countFreq(2), words3: countFreq(3) };
  }, [text]);

  return (
    <div className="space-y-4">
      <ToolField label="Text to analyze">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your content here..."
          className="min-h-[160px] resize-y"
        />
      </ToolField>
      <ToolResult label="Total Words (3+ chars)" value={analysis.total} />
      <div className="grid gap-4 lg:grid-cols-3">
        {[
          { title: "Single Words", data: analysis.words1 },
          { title: "2-Word Phrases", data: analysis.words2 },
          { title: "3-Word Phrases", data: analysis.words3 },
        ].map((section) => (
          <Card key={section.title} className={cn(cardClass, "max-h-96 overflow-y-auto")}>
            <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {section.title} ({section.data.length})
            </h3>
            {section.data.length === 0 ? (
              <p className="text-xs text-slate-400">No repeated phrases found.</p>
            ) : (
              <div className="space-y-1.5">
                {section.data.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-md border border-slate-200 px-2 py-1 text-xs dark:border-slate-800"
                  >
                    <span className="font-mono text-slate-700 dark:text-slate-300">{item.phrase}</span>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
                        {item.count}x
                      </Badge>
                      <span className="font-mono text-slate-500">{item.density}%</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

// ===========================================================================
// 27. robotsGenerator
// ===========================================================================
export const RobotsGenerator = () => {
  const [mode, setMode] = useState<"allow" | "disallow" | "custom">("allow");
  const [customRules, setCustomRules] = useState(
    "User-agent: *\nDisallow: /admin/\nDisallow: /private/",
  );
  const [sitemap, setSitemap] = useState("https://example.com/sitemap.xml");

  const output = useMemo(() => {
    let s = "";
    if (mode === "allow") {
      s = "User-agent: *\nAllow: /\n";
    } else if (mode === "disallow") {
      s = "User-agent: *\nDisallow: /\n";
    } else {
      s = customRules + "\n";
    }
    if (sitemap.trim()) s += `\nSitemap: ${sitemap}`;
    return s;
  }, [mode, customRules, sitemap]);

  return (
    <div className="space-y-4">
      <ToolField label="Default behavior">
        <Select value={mode} onValueChange={(v) => setMode(v as "allow" | "disallow" | "custom")}>
          <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="allow">Allow all (open site)</SelectItem>
            <SelectItem value="disallow">Disallow all (block everything)</SelectItem>
            <SelectItem value="custom">Custom rules</SelectItem>
          </SelectContent>
        </Select>
      </ToolField>
      {mode === "custom" && (
        <ToolField label="Custom rules">
          <Textarea
            value={customRules}
            onChange={(e) => setCustomRules(e.target.value)}
            className="min-h-[140px] resize-y font-mono text-sm"
          />
        </ToolField>
      )}
      <ToolField label="Sitemap URL (optional)">
        <Input value={sitemap} onChange={(e) => setSitemap(e.target.value)} placeholder="https://..." />
      </ToolField>
      <ToolField label="robots.txt output">
        <Textarea
          readOnly
          value={output}
          className="min-h-[180px] resize-y font-mono text-sm bg-slate-50 dark:bg-slate-950"
        />
      </ToolField>
      <ToolToolbar>
        <CopyButton text={output} />
        <DownloadButton content={output} filename="robots.txt" />
      </ToolToolbar>
    </div>
  );
};

// ===========================================================================
// 28. httpStatus
// ===========================================================================
const HTTP_STATUSES: { code: number; name: string; desc: string; category: string }[] = [
  // 1xx
  { code: 100, name: "Continue", desc: "The server has received the request headers and the client should proceed to send the request body.", category: "1xx Informational" },
  { code: 101, name: "Switching Protocols", desc: "The requester has asked the server to switch protocols and the server has agreed.", category: "1xx Informational" },
  { code: 102, name: "Processing", desc: "The server has received and is processing the request, but no response is available yet.", category: "1xx Informational" },
  // 2xx
  { code: 200, name: "OK", desc: "Standard response for successful HTTP requests.", category: "2xx Success" },
  { code: 201, name: "Created", desc: "The request has been fulfilled, resulting in the creation of a new resource.", category: "2xx Success" },
  { code: 202, name: "Accepted", desc: "The request has been accepted for processing, but the processing has not been completed.", category: "2xx Success" },
  { code: 204, name: "No Content", desc: "The server successfully processed the request and is not returning any content.", category: "2xx Success" },
  { code: 206, name: "Partial Content", desc: "The server is delivering only part of the resource due to a range header.", category: "2xx Success" },
  // 3xx
  { code: 301, name: "Moved Permanently", desc: "This and all future requests should be directed to the given URI.", category: "3xx Redirection" },
  { code: 302, name: "Found", desc: "Tells the client to look at another URL for the resource (temporary).", category: "3xx Redirection" },
  { code: 304, name: "Not Modified", desc: "Indicates the resource has not been modified since the version specified by the request headers.", category: "3xx Redirection" },
  { code: 307, name: "Temporary Redirect", desc: "The request should be repeated with another URI; however, future requests should still use the original URI.", category: "3xx Redirection" },
  { code: 308, name: "Permanent Redirect", desc: "The request and all future requests should be repeated using another URI.", category: "3xx Redirection" },
  // 4xx
  { code: 400, name: "Bad Request", desc: "The server cannot or will not process the request due to an apparent client error.", category: "4xx Client Error" },
  { code: 401, name: "Unauthorized", desc: "Authentication is required and has failed or has not yet been provided.", category: "4xx Client Error" },
  { code: 403, name: "Forbidden", desc: "The request was valid, but the server is refusing action.", category: "4xx Client Error" },
  { code: 404, name: "Not Found", desc: "The requested resource could not be found but may be available in the future.", category: "4xx Client Error" },
  { code: 405, name: "Method Not Allowed", desc: "A request method is not supported for the requested resource.", category: "4xx Client Error" },
  { code: 408, name: "Request Timeout", desc: "The server timed out waiting for the request.", category: "4xx Client Error" },
  { code: 409, name: "Conflict", desc: "Indicates that the request could not be processed because of conflict in the current state of the resource.", category: "4xx Client Error" },
  { code: 410, name: "Gone", desc: "Indicates that the resource requested is no longer available and will not be available again.", category: "4xx Client Error" },
  { code: 418, name: "I'm a Teapot", desc: "The server cannot brew coffee because it is a teapot (RFC 2324).", category: "4xx Client Error" },
  { code: 422, name: "Unprocessable Entity", desc: "The request was well-formed but was unable to be followed due to semantic errors.", category: "4xx Client Error" },
  { code: 429, name: "Too Many Requests", desc: "The user has sent too many requests in a given amount of time.", category: "4xx Client Error" },
  // 5xx
  { code: 500, name: "Internal Server Error", desc: "A generic error message, given when an unexpected condition was encountered.", category: "5xx Server Error" },
  { code: 501, name: "Not Implemented", desc: "The server does not recognise the request method, or lacks the ability to fulfill it.", category: "5xx Server Error" },
  { code: 502, name: "Bad Gateway", desc: "The server received an invalid response from an upstream server.", category: "5xx Server Error" },
  { code: 503, name: "Service Unavailable", desc: "The server cannot handle the request (overloaded or down for maintenance).", category: "5xx Server Error" },
  { code: 504, name: "Gateway Timeout", desc: "The upstream server failed to send a request in time.", category: "5xx Server Error" },
  { code: 511, name: "Network Authentication Required", desc: "The client needs to authenticate to gain network access.", category: "5xx Server Error" },
];

const categoryColors: Record<string, string> = {
  "1xx Informational": "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  "2xx Success": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300",
  "3xx Redirection": "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
  "4xx Client Error": "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300",
  "5xx Server Error": "bg-rose-100 text-rose-700 dark:bg-rose-900 dark:text-rose-300",
};

export const HttpStatus = () => {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<typeof HTTP_STATUSES[0] | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return HTTP_STATUSES;
    return HTTP_STATUSES.filter(
      (s) =>
        s.code.toString().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q),
    );
  }, [search]);

  const categories = Array.from(new Set(HTTP_STATUSES.map((s) => s.category)));

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search status codes..."
          className="pl-10"
        />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className={cn(cardClass, "max-h-[480px] overflow-y-auto")}>
          {categories.map((cat) => {
            const items = filtered.filter((s) => s.category === cat);
            if (items.length === 0) return null;
            return (
              <div key={cat} className="mb-3">
                <h3 className="mb-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {cat}
                </h3>
                <div className="space-y-1">
                  {items.map((s) => (
                    <button
                      key={s.code}
                      onClick={() => setSelected(s)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-md border px-3 py-1.5 text-left text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-800",
                        selected?.code === s.code
                          ? "border-emerald-400 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/30"
                          : "border-slate-200 dark:border-slate-800",
                      )}
                    >
                      <Badge className={categoryColors[s.category]}>{s.code}</Badge>
                      <span className="text-slate-700 dark:text-slate-300">{s.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <p className="text-sm text-slate-500">No matching status codes.</p>
          )}
        </Card>
        <Card className={cardClass}>
          {selected ? (
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "rounded-lg px-3 py-1.5 font-mono text-2xl font-bold",
                    categoryColors[selected.category],
                  )}
                >
                  {selected.code}
                </span>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {selected.name}
                  </h2>
                  <p className="text-xs text-slate-500">{selected.category}</p>
                </div>
              </div>
              <div>
                <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-500">
                  Description
                </h4>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {selected.desc}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex h-full items-center justify-center text-slate-400">
              <div className="text-center">
                <Eye className="mx-auto mb-2 h-8 w-8" />
                <p className="text-sm">Click a status code to see details</p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

// ===========================================================================
// 29. qrGenerator
// ===========================================================================
export const QrGenerator = () => {
  const [text, setText] = useState("https://example.com");
  const [size, setSize] = useState("300");
  const [color, setColor] = useState("#000000");
  const [bg, setBg] = useState("#ffffff");
  const [ecc, setEcc] = useState("L");

  const [url, setUrl] = useState("");

  // Drawn in the browser, so the encoded text is never sent anywhere.
  useEffect(() => {
    let cancelled = false;
    const width = Math.min(1000, Math.max(64, Number(size) || 300));
    const draw = text.trim()
      ? QRCode.toDataURL(text, {
          width,
          margin: 2,
          color: { dark: color, light: bg },
          errorCorrectionLevel: ecc as "L" | "M" | "Q" | "H",
        })
      : Promise.resolve("");
    draw
      .then((data) => !cancelled && setUrl(data))
      // Half-typed colours and over-long text end up here.
      .catch(() => !cancelled && setUrl(""));
    return () => {
      cancelled = true;
    };
  }, [text, size, color, bg, ecc]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3">
          <ToolField label="Text or URL to encode">
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="https://example.com"
              className="min-h-[100px] resize-y"
            />
          </ToolField>
          <div className="grid grid-cols-2 gap-3">
            <NumberInput label="Size" value={size} onChange={setSize} min={64} max={1000} suffix="px" />
            <ToolField label="Error correction">
              <Select value={ecc} onValueChange={setEcc}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="L">Low (7%)</SelectItem>
                  <SelectItem value="M">Medium (15%)</SelectItem>
                  <SelectItem value="Q">Quartile (25%)</SelectItem>
                  <SelectItem value="H">High (30%)</SelectItem>
                </SelectContent>
              </Select>
            </ToolField>
            <ToolField label="Foreground color">
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="h-9 w-12 cursor-pointer rounded border border-slate-300 dark:border-slate-700"
                />
                <Input value={color} onChange={(e) => setColor(e.target.value)} className="font-mono" />
              </div>
            </ToolField>
            <ToolField label="Background color">
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={bg}
                  onChange={(e) => setBg(e.target.value)}
                  className="h-9 w-12 cursor-pointer rounded border border-slate-300 dark:border-slate-700"
                />
                <Input value={bg} onChange={(e) => setBg(e.target.value)} className="font-mono" />
              </div>
            </ToolField>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950">
          {url ? (
            <>
              <img
                src={url}
                alt="Generated QR code"
                className="rounded-lg border border-slate-300 dark:border-slate-700"
                style={{ maxWidth: "100%", height: "auto" }}
              />
              <a
                href={url}
                download="qrcode.png"
                className="mt-4"
              >
                <Button variant="outline" size="sm" className="gap-1.5">
                  <ArrowRight className="h-4 w-4" /> Download PNG
                </Button>
              </a>
            </>
          ) : (
            <p className="text-sm text-slate-400">Enter text to generate QR code</p>
          )}
        </div>
      </div>
    </div>
  );
};

// ===========================================================================
// 30. passwordGenerator
// ===========================================================================
const PWD_SETS = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  num: "0123456789",
  sym: "!@#$%^&*()_+-=[]{}|;:,.<>?",
};

function secureRandomInt(max: number): number {
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return arr[0] % max;
  }
  return Math.floor(Math.random() * max);
}

export const PasswordGenerator = () => {
  const [length, setLength] = useState(16);
  const [opts, setOpts] = useState({ lower: true, upper: true, num: true, sym: true });
  const [passwords, setPasswords] = useState<string[]>([]);

  const charSet = useMemo(
    () =>
      (opts.lower ? PWD_SETS.lower : "") +
      (opts.upper ? PWD_SETS.upper : "") +
      (opts.num ? PWD_SETS.num : "") +
      (opts.sym ? PWD_SETS.sym : ""),
    [opts],
  );

  const generateOne = () => {
    if (!charSet) {
      toast.error("Select at least one character set");
      return "";
    }
    return Array.from({ length }, () => charSet[secureRandomInt(charSet.length)]).join("");
  };

  const generate = () => {
    const pwd = generateOne();
    if (pwd) {
      setPasswords([pwd]);
      toast.success("Password generated");
    }
  };
  const generateMultiple = () => {
    if (!charSet) {
      toast.error("Select at least one character set");
      return;
    }
    const list = Array.from({ length: 10 }, () =>
      Array.from({ length }, () => charSet[secureRandomInt(charSet.length)]).join(""),
    );
    setPasswords(list);
    toast.success("10 passwords generated");
  };

  const strength = useMemo(() => {
    if (!passwords[0]) return { score: 0, label: "—", color: "bg-slate-200", percent: 0 };
    const pwd = passwords[0];
    let s = 0;
    if (pwd.length >= 8) s++;
    if (pwd.length >= 12) s++;
    if (pwd.length >= 16) s++;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) s++;
    if (/\d/.test(pwd)) s++;
    if (/[^a-zA-Z0-9]/.test(pwd)) s++;
    const labels = ["Very Weak", "Weak", "Fair", "Good", "Strong", "Very Strong", "Excellent"];
    const colors = [
      "bg-red-500",
      "bg-red-500",
      "bg-amber-500",
      "bg-yellow-500",
      "bg-lime-500",
      "bg-emerald-500",
      "bg-emerald-600",
    ];
    return { score: s, label: labels[s], color: colors[s], percent: (s / 6) * 100 };
  }, [passwords]);

  return (
    <div className="space-y-4">
      <Card className={cn(cardClass, "space-y-4")}>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <Label className="text-sm font-medium">Password length</Label>
            <span className="font-mono text-sm font-bold text-emerald-700 dark:text-emerald-400">
              {length}
            </span>
          </div>
          <Slider
            value={[length]}
            min={4}
            max={64}
            step={1}
            onValueChange={(v) => setLength(v[0])}
          />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { key: "lower", label: "Lowercase (a-z)" },
            { key: "upper", label: "Uppercase (A-Z)" },
            { key: "num", label: "Numbers (0-9)" },
            { key: "sym", label: "Symbols (!@#$)" },
          ].map((o) => (
            <div key={o.key} className="flex items-center gap-2">
              <Checkbox
                checked={opts[o.key as keyof typeof opts]}
                onCheckedChange={(v) => setOpts({ ...opts, [o.key]: !!v })}
                id={`pwd-${o.key}`}
              />
              <Label htmlFor={`pwd-${o.key}`} className="text-xs">
                {o.label}
              </Label>
            </div>
          ))}
        </div>
      </Card>
      <ToolToolbar>
        <Button onClick={generate} className="bg-emerald-600 hover:bg-emerald-700 gap-1.5">
          <RefreshCw className="h-4 w-4" /> Generate
        </Button>
        <Button onClick={generateMultiple} variant="outline" className="gap-1.5">
          <Plus className="h-4 w-4" /> Generate 10
        </Button>
      </ToolToolbar>
      {passwords.length > 0 && (
        <div className="space-y-3">
          {passwords.length === 1 && (
            <Card className={cardClass}>
              <div className="mb-2 flex items-center justify-between">
                <Label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Strength
                </Label>
                <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
                  {strength.label}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={cn("h-full transition-all", strength.color)}
                  style={{ width: `${strength.percent}%` }}
                />
              </div>
            </Card>
          )}
          <div className="space-y-1.5 max-h-80 overflow-y-auto">
            {passwords.map((p, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="font-mono text-sm text-slate-800 dark:text-slate-200 break-all">
                  {p}
                </span>
                <CopyButton text={p} label="" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ===========================================================================
// passwordStrength
// ===========================================================================
const COMMON_PASSWORDS = /^(password|passw0rd|qwerty|letmein|welcome|admin|iloveyou|abc123|123456)/i;

export const PasswordStrength = () => {
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);

  const pool =
    (/[a-z]/.test(password) ? 26 : 0) +
    (/[A-Z]/.test(password) ? 26 : 0) +
    (/\d/.test(password) ? 10 : 0) +
    (/[^a-zA-Z0-9]/.test(password) ? 33 : 0);
  const predictable = COMMON_PASSWORDS.test(password) || /^(.)\1+$/.test(password);
  const bits = password ? Math.round(predictable ? 10 : password.length * Math.log2(pool)) : 0;
  const level =
    bits >= 80 ? { label: "Strong", color: "bg-emerald-600" }
    : bits >= 60 ? { label: "Good", color: "bg-lime-500" }
    : bits >= 40 ? { label: "Fair", color: "bg-amber-500" }
    : { label: "Weak", color: "bg-red-500" };
  const checks = [
    { label: "At least 12 characters", ok: password.length >= 12 },
    { label: "Upper and lowercase letters", ok: /[a-z]/.test(password) && /[A-Z]/.test(password) },
    { label: "A number", ok: /\d/.test(password) },
    { label: "A symbol", ok: /[^a-zA-Z0-9]/.test(password) },
    { label: "Not a common or repeated pattern", ok: password.length > 0 && !predictable },
  ];

  return (
    <div className="space-y-4">
      <ToolField label="Password to check" hint="Checked in your browser. It is never sent anywhere.">
        <div className="flex gap-2">
          <Input
            type={visible ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="off"
            className="font-mono"
          />
          <Button variant="outline" onClick={() => setVisible(!visible)}>
            {visible ? "Hide" : "Show"}
          </Button>
        </div>
      </ToolField>
      <Card className={cn(cardClass, "space-y-3")}>
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-slate-700 dark:text-slate-300">{password ? level.label : "—"}</span>
          <span className="tabular-nums text-slate-500">about {bits} bits</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div className={cn("h-full transition-all", level.color)} style={{ width: `${Math.min(100, bits)}%` }} />
        </div>
        <ul className="space-y-1.5">
          {checks.map((check) => (
            <li
              key={check.label}
              className={cn(
                "flex items-center gap-2 text-sm",
                check.ok ? "text-slate-700 dark:text-slate-300" : "text-slate-400"
              )}
            >
              <span className={cn("h-1.5 w-1.5 rounded-full", check.ok ? "bg-emerald-600" : "bg-slate-300 dark:bg-slate-700")} />
              {check.label}
              <span className="sr-only">{check.ok ? "(met)" : "(not met)"}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
};

// ===========================================================================
// 31. slugGenerator
// ===========================================================================
const STOP_WORDS_SLUG = new Set([
  "a", "an", "the", "and", "or", "but", "of", "in", "on", "at", "to", "for",
  "with", "by", "is", "are", "was", "were", "be", "been", "being", "have",
  "has", "had", "do", "does", "did", "will", "would", "could", "should",
]);

export const SlugGenerator = () => {
  const [text, setText] = useState("");
  const [sep, setSep] = useState<"-" | "_">("-");
  const [lowercase, setLowercase] = useState(true);
  const [removeStop, setRemoveStop] = useState(false);

  const slug = useMemo(() => {
    let s = text.trim();
    if (removeStop) {
      s = s
        .split(/\s+/)
        .filter((w) => !STOP_WORDS_SLUG.has(w.toLowerCase()))
        .join(" ");
    }
    s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (lowercase) s = s.toLowerCase();
    s = s.replace(/[^a-zA-Z0-9]+/g, sep);
    s = s.replace(new RegExp(`^[${sep}]+|[${sep}]+$`, "g"), "");
    return s;
  }, [text, sep, lowercase, removeStop]);

  return (
    <div className="space-y-4">
      <ToolField label="Text to slugify">
        <Textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Hello World! This is a Test."
          className="min-h-[100px] resize-y"
        />
      </ToolField>
      <Card className={cn(cardClass, "grid gap-3 sm:grid-cols-3")}>
        <ToolField label="Separator">
          <Select value={sep} onValueChange={(v) => setSep(v as "-" | "_")}>
            <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="-">Hyphen (-)</SelectItem>
              <SelectItem value="_">Underscore (_)</SelectItem>
            </SelectContent>
          </Select>
        </ToolField>
        <ToolField label="Lowercase">
          <div className="flex items-center gap-2 h-9">
            <Switch checked={lowercase} onCheckedChange={setLowercase} />
            <span className="text-sm text-slate-500">{lowercase ? "Yes" : "No"}</span>
          </div>
        </ToolField>
        <ToolField label="Remove stop words">
          <div className="flex items-center gap-2 h-9">
            <Switch checked={removeStop} onCheckedChange={setRemoveStop} />
            <span className="text-sm text-slate-500">{removeStop ? "Yes" : "No"}</span>
          </div>
        </ToolField>
      </Card>
      <ToolField label="Slug">
        <Input
          readOnly
          value={slug}
          placeholder="slug-will-appear-here"
          className="font-mono text-base"
        />
      </ToolField>
      <ToolToolbar>
        {slug && <CopyButton text={slug} label="Copy slug" />}
      </ToolToolbar>
    </div>
  );
};

// ===========================================================================
// 32. emailValidator
// ===========================================================================
const COMMON_TYPOS: Record<string, string> = {
  "gmial.com": "gmail.com",
  "gmai.com": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.cm": "gmail.com",
  "gmal.com": "gmail.com",
  "yahooo.com": "yahoo.com",
  "yaho.com": "yahoo.com",
  "yhaoo.com": "yahoo.com",
  "hotmial.com": "hotmail.com",
  "hotmai.com": "hotmail.com",
  "hotmal.com": "hotmail.com",
  "outloo.com": "outlook.com",
  "outlok.com": "outlook.com",
  "icoud.com": "icloud.com",
  "iclod.com": "icloud.com",
};

function validateEmail(email: string): {
  valid: boolean;
  domain: string;
  suggestion: string;
  reason: string;
} {
  const trimmed = email.trim();
  if (!trimmed) return { valid: false, domain: "", suggestion: "", reason: "Empty" };
  const re = /^[a-zA-Z0-9._%+-]+@([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/;
  const m = trimmed.match(re);
  if (!m) {
    if (!trimmed.includes("@")) return { valid: false, domain: "", suggestion: "", reason: "Missing @" };
    return { valid: false, domain: "", suggestion: "", reason: "Invalid format" };
  }
  const domain = m[1].toLowerCase();
  const suggestion = COMMON_TYPOS[domain] || "";
  return { valid: true, domain, suggestion, reason: "OK" };
}

export const EmailValidator = () => {
  const [input, setInput] = useState("");

  const results = useMemo(() => {
    const emails = input.split(/[\n,]/).map((e) => e.trim()).filter(Boolean);
    return emails.map((email) => ({ email, ...validateEmail(email) }));
  }, [input]);

  const validCount = results.filter((r) => r.valid).length;

  return (
    <div className="space-y-4">
      <ToolField label="Email(s) to validate (one per line or comma separated)">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={"user@example.com\njohn@gmial.com"}
          className="min-h-[120px] resize-y font-mono text-sm"
        />
      </ToolField>
      {results.length > 0 && (
        <InfoBanner type={validCount === results.length ? "success" : "info"}>
          <strong>{validCount}</strong> of <strong>{results.length}</strong> email
          {results.length > 1 ? "s" : ""} valid.
        </InfoBanner>
      )}
      {results.length > 0 && (
        <Card className={cn(cardClass, "max-h-96 overflow-y-auto space-y-2")}>
          {results.map((r, i) => (
            <div
              key={i}
              className={cn(
                "flex items-start gap-3 rounded-lg border p-3",
                r.valid
                  ? "border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30"
                  : "border-rose-200 bg-rose-50 dark:border-rose-900 dark:bg-rose-950/30",
              )}
            >
              {r.valid ? (
                <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="h-5 w-5 flex-shrink-0 text-rose-600" />
              )}
              <div className="flex-1 min-w-0">
                <p className="font-mono text-sm text-slate-800 dark:text-slate-200 break-all">
                  {r.email}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {r.valid ? (
                    <>
                      Domain: <span className="font-mono">{r.domain}</span>
                      {r.suggestion && (
                        <span className="ml-2 text-amber-700 dark:text-amber-400">
                          Did you mean <span className="font-mono">{r.suggestion}</span>?
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="text-rose-700 dark:text-rose-400">Invalid: {r.reason}</span>
                  )}
                </p>
              </div>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
};

// ===========================================================================
// 33. utmBuilder
// ===========================================================================
export const UtmBuilder = () => {
  const [url, setUrl] = useState("");
  const [source, setSource] = useState("");
  const [medium, setMedium] = useState("");
  const [campaign, setCampaign] = useState("");
  const [term, setTerm] = useState("");
  const [content, setContent] = useState("");

  const output = useMemo(() => {
    if (!url.trim()) return "";
    try {
      const u = new URL(url.trim());
      if (source) u.searchParams.set("utm_source", source);
      if (medium) u.searchParams.set("utm_medium", medium);
      if (campaign) u.searchParams.set("utm_campaign", campaign);
      if (term) u.searchParams.set("utm_term", term);
      if (content) u.searchParams.set("utm_content", content);
      return u.toString();
    } catch {
      return "Invalid URL — please enter a full URL including https://";
    }
  }, [url, source, medium, campaign, term, content]);

  const isValidUrl = useMemo(() => {
    try {
      new URL(url.trim());
      return true;
    } catch {
      return false;
    }
  }, [url]);

  return (
    <div className="space-y-4">
      <ToolField label="Website URL" hint="Full URL including https://">
        <Input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com/landing-page"
          className="font-mono text-sm"
        />
      </ToolField>
      <Card className={cn(cardClass, "grid gap-3 sm:grid-cols-2")}>
        <ToolField label="Campaign Source * (utm_source)">
          <Input value={source} onChange={(e) => setSource(e.target.value)} placeholder="google" />
        </ToolField>
        <ToolField label="Campaign Medium * (utm_medium)">
          <Input value={medium} onChange={(e) => setMedium(e.target.value)} placeholder="cpc" />
        </ToolField>
        <ToolField label="Campaign Name * (utm_campaign)">
          <Input
            value={campaign}
            onChange={(e) => setCampaign(e.target.value)}
            placeholder="spring_sale"
          />
        </ToolField>
        <ToolField label="Campaign Term (utm_term)">
          <Input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="running+shoes" />
        </ToolField>
        <ToolField label="Campaign Content (utm_content)">
          <Input
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="logolink"
          />
        </ToolField>
      </Card>
      {output && (
        <>
          {isValidUrl ? (
            <ToolField label="Generated UTM URL">
              <Textarea
                readOnly
                value={output}
                className="min-h-[100px] resize-y font-mono text-sm bg-emerald-50 dark:bg-emerald-950/30"
              />
            </ToolField>
          ) : (
            <InfoBanner type="warning">
              <AlertCircle className="inline h-4 w-4 mr-1" />
              {output}
            </InfoBanner>
          )}
          {isValidUrl && (
            <ToolToolbar>
              <CopyButton text={output} label="Copy URL" />
            </ToolToolbar>
          )}
        </>
      )}
    </div>
  );
};
