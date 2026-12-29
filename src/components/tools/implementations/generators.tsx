"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import {
  CopyButton,
  DownloadButton,
  ToolField,
  ToolResult,
  InfoBanner,
  NumberInput,
} from "./shared";
import {
  Play,
  Pause,
  RotateCcw,
  Upload,
  Download,
  Volume2,
  Dice5,
  Shuffle,
  Clock,
  Zap,
  Heart,
  RefreshCw,
  Flag,
  Hash,
  Sparkles,
  ArrowRight,
  ArrowLeftRight,
  Copy,
  Check,
} from "lucide-react";

// ==================== Shared styles ====================
const cardCls =
  "rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900";

// ==================== Data ====================
const MALE_NAMES = [
  "James","John","Robert","Michael","William","David","Joseph","Charles","Thomas",
  "Christopher","Daniel","Matthew","Anthony","Mark","Donald","Steven","Paul","Andrew",
  "Joshua","Kenneth","Kevin","Brian","George","Edward","Ronald","Timothy","Jason",
  "Jeffrey","Ryan","Jacob","Gary","Nicholas","Eric","Jonathan","Stephen","Larry",
  "Justin","Scott","Brandon","Benjamin","Samuel","Raymond","Gregory","Frank","Alexander",
];
const FEMALE_NAMES = [
  "Mary","Patricia","Jennifer","Linda","Elizabeth","Barbara","Susan","Jessica","Sarah",
  "Karen","Lisa","Nancy","Betty","Sandra","Margaret","Ashley","Kimberly","Emily","Donna",
  "Michelle","Carol","Amanda","Melissa","Deborah","Stephanie","Rebecca","Sharon","Laura",
  "Cynthia","Amy","Kathleen","Angela","Shirley","Anna","Brenda","Pamela","Nicole","Emma",
  "Samantha","Katherine","Christine","Debra","Rachel","Catherine","Carolyn","Janet","Ruth",
];
const LAST_NAMES = [
  "Smith","Johnson","Williams","Brown","Jones","Garcia","Miller","Davis","Rodriguez",
  "Martinez","Hernandez","Lopez","Gonzalez","Wilson","Anderson","Thomas","Taylor","Moore",
  "Jackson","Martin","Lee","Perez","Thompson","White","Harris","Sanchez","Clark","Ramirez",
  "Lewis","Robinson","Walker","Young","Allen","King","Wright","Scott","Torres","Nguyen",
  "Hill","Flores","Green","Adams","Nelson","Baker","Hall","Rivera","Campbell","Mitchell",
  "Carter","Roberts","Reed","Cook","Morgan","Bell","Murphy","Bailey","Cooper","Reyes",
];

const QUOTES: { text: string; author: string }[] = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
  { text: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },
  { text: "The man who moves a mountain begins by carrying away small stones.", author: "Confucius" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Quality is not an act, it is a habit.", author: "Aristotle" },
  { text: "If you want to lift yourself up, lift up someone else.", author: "Booker T. Washington" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
  { text: "The only limit to our realization of tomorrow will be our doubts of today.", author: "Franklin D. Roosevelt" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "What you get by achieving your goals is not as important as what you become.", author: "Zig Ziglar" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "The mind is everything. What you think you become.", author: "Buddha" },
  { text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein" },
  { text: "I have not failed. I've just found 10,000 ways that won't work.", author: "Thomas Edison" },
  { text: "It is never too late to be what you might have been.", author: "George Eliot" },
  { text: "The journey of a thousand miles begins with a single step.", author: "Lao Tzu" },
  { text: "Whatever the mind of man can conceive and believe, it can achieve.", author: "Napoleon Hill" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { text: "Fall seven times and stand up eight.", author: "Japanese Proverb" },
  { text: "The only person you are destined to become is the person you decide to be.", author: "Ralph Waldo Emerson" },
  { text: "Go confidently in the direction of your dreams. Live the life you have imagined.", author: "Henry David Thoreau" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau" },
  { text: "Don't be afraid to give up the good to go for the great.", author: "John D. Rockefeller" },
];

const WORDS = [
  "apple","banana","cherry","ocean","mountain","river","forest","desert","cloud","storm",
  "rainbow","lightning","thunder","sunshine","moonlight","starlight","horizon","breeze",
  "whisper","shadow","silence","echo","melody","rhythm","harmony","verse","poem","story",
  "legend","myth","dream","vision","journey","adventure","discovery","wonder","mystery",
  "secret","treasure","golden","silver","crystal","emerald","ruby","sapphire","diamond",
  "pearl","coral","jade","ivory","velvet","satin","cotton","leather","glass","paper",
  "book","letter","word","sentence","chapter","novel","library","museum","gallery",
  "theater","concert","symphony","orchestra","guitar","piano","violin","drum","trumpet",
  "flute","harp","singer","dancer","artist","painter","sculptor","poet","writer",
  "teacher","doctor","lawyer","judge","soldier","captain","sailor","pilot","driver",
  "rider","hunter","fisher","farmer","baker","chef","waiter","barista","friend","family",
  "parent","child","brother","sister","cousin","uncle","aunt","nephew","niece","hero",
  "genius","inventor","explorer","pioneer","traveler","tourist","wanderer","pilgrim",
  "seeker","finder","keeper","maker","builder","creator","designer","planner","thinker",
  "speaker","listener","observer","witness","player","gamer","referee","coach","teammate",
  "opponent","rival","companion","ally","partner","mentor","student","master","beginner",
  "expert","novice","champion","summer","winter","spring","autumn","morning","evening",
  "midnight","noon","today","tomorrow","always","never","sometimes","quickly","slowly",
  "quietly","loudly","gently","bravely","kindly","brightly","clearly","softly","warmly",
  "calmly","wildly","freely","safely","boldly","carefully","eagerly","fairly","gladly",
  "happily","joyfully","luckily","naturally","openly","politely","rapidly","simply",
  "truly","wisely","courage","wisdom","beauty","wonder","power","truth","peace","faith",
];

const MORSE_MAP: Record<string, string> = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....",
  I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.",
  Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-",
  Y: "-.--", Z: "--..", "0": "-----", "1": ".----", "2": "..---", "3": "...--",
  "4": "....-", "5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----.",
  ".": ".-.-.-", ",": "--..--", "?": "..--..", "'": ".----.", "!": "-.-.--",
  "/": "-..-.", "(": "-.--.", ")": "-.--.-", "&": ".-...", ":": "---...",
  ";": "-.-.-.", "=": "-...-", "+": ".-.-.", "-": "-....-", "_": "..--.-",
  '"': ".-..-.", "@": ".--.-.",
};
const MORSE_REVERSE: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE_MAP).map(([k, v]) => [v, k])
);

const NATO_ALPHABET: Record<string, string> = {
  A: "Alfa", B: "Bravo", C: "Charlie", D: "Delta", E: "Echo", F: "Foxtrot",
  G: "Golf", H: "Hotel", I: "India", J: "Juliett", K: "Kilo", L: "Lima",
  M: "Mike", N: "November", O: "Oscar", P: "Papa", Q: "Quebec", R: "Romeo",
  S: "Sierra", T: "Tango", U: "Uniform", V: "Victor", W: "Whiskey", X: "X-ray",
  Y: "Yankee", Z: "Zulu", "0": "Zero", "1": "One", "2": "Two", "3": "Three",
  "4": "Four", "5": "Five", "6": "Six", "7": "Seven", "8": "Eight", "9": "Niner",
};

const ZODIAC_SIGNS = [
  { name: "Capricorn", symbol: "♑", element: "Earth", start: [12, 22], end: [1, 19], traits: ["Disciplined","Responsible","Ambitious","Patient"], compatible: ["Taurus","Virgo","Scorpio","Pisces"] },
  { name: "Aquarius", symbol: "♒", element: "Air", start: [1, 20], end: [2, 18], traits: ["Independent","Innovative","Humanitarian","Original"], compatible: ["Gemini","Libra","Aries","Sagittarius"] },
  { name: "Pisces", symbol: "♓", element: "Water", start: [2, 19], end: [3, 20], traits: ["Compassionate","Artistic","Intuitive","Gentle"], compatible: ["Cancer","Scorpio","Taurus","Capricorn"] },
  { name: "Aries", symbol: "♈", element: "Fire", start: [3, 21], end: [4, 19], traits: ["Courageous","Energetic","Confident","Leadership"], compatible: ["Leo","Sagittarius","Gemini","Aquarius"] },
  { name: "Taurus", symbol: "♉", element: "Earth", start: [4, 20], end: [5, 20], traits: ["Reliable","Patient","Practical","Devoted"], compatible: ["Virgo","Capricorn","Cancer","Pisces"] },
  { name: "Gemini", symbol: "♊", element: "Air", start: [5, 21], end: [6, 20], traits: ["Curious","Adaptable","Witty","Communicative"], compatible: ["Libra","Aquarius","Aries","Leo"] },
  { name: "Cancer", symbol: "♋", element: "Water", start: [6, 21], end: [7, 22], traits: ["Emotional","Loyal","Sympathetic","Protective"], compatible: ["Scorpio","Pisces","Taurus","Virgo"] },
  { name: "Leo", symbol: "♌", element: "Fire", start: [7, 23], end: [8, 22], traits: ["Confident","Creative","Generous","Charismatic"], compatible: ["Aries","Sagittarius","Gemini","Libra"] },
  { name: "Virgo", symbol: "♍", element: "Earth", start: [8, 23], end: [9, 22], traits: ["Analytical","Practical","Hardworking","Kind"], compatible: ["Taurus","Capricorn","Cancer","Scorpio"] },
  { name: "Libra", symbol: "♎", element: "Air", start: [9, 23], end: [10, 22], traits: ["Diplomatic","Fair","Social","Cooperative"], compatible: ["Gemini","Aquarius","Leo","Sagittarius"] },
  { name: "Scorpio", symbol: "♏", element: "Water", start: [10, 23], end: [11, 21], traits: ["Passionate","Resourceful","Brave","Determined"], compatible: ["Cancer","Pisces","Virgo","Capricorn"] },
  { name: "Sagittarius", symbol: "♐", element: "Fire", start: [11, 22], end: [12, 21], traits: ["Adventurous","Optimistic","Honest","Independent"], compatible: ["Aries","Leo","Libra","Aquarius"] },
];

const CHINESE_ZODIAC = ["Rat","Ox","Tiger","Rabbit","Dragon","Snake","Horse","Goat","Monkey","Rooster","Dog","Pig"];
const CHINESE_EMBLEMS = ["🐀","🐂","🐅","🐇","🐉","🐍","🐎","🐐","🐒","🐓","🐕","🐖"];

const LETTER_VALUES: Record<string, number> = {
  A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,I:9,
  J:1,K:2,L:3,M:4,N:5,O:6,P:7,Q:8,R:9,
  S:1,T:2,U:3,V:4,W:5,X:6,Y:7,Z:8,
};

const NUMEROLOGY_MEANINGS: Record<number, string> = {
  1: "Leadership, independence, ambition, and pioneering spirit.",
  2: "Cooperation, diplomacy, sensitivity, and partnership.",
  3: "Creativity, self-expression, optimism, and communication.",
  4: "Stability, discipline, hard work, and foundation.",
  5: "Freedom, adventure, change, and adaptability.",
  6: "Responsibility, nurturing, harmony, and service.",
  7: "Spirituality, analysis, wisdom, and introspection.",
  8: "Power, abundance, ambition, and material success.",
  9: "Compassion, idealism, humanitarianism, and completion.",
  11: "Master number - intuition, inspiration, and spiritual insight.",
  22: "Master number - master builder, visionary, practical idealism.",
  33: "Master number - master teacher, selfless service, and healing.",
};

const MAJOR_TIMEZONES = [
  { id: "UTC", label: "UTC (Coordinated Universal Time)", city: "UTC" },
  { id: "America/New_York", label: "New York (EST/EDT)", city: "New York" },
  { id: "America/Los_Angeles", label: "Los Angeles (PST/PDT)", city: "Los Angeles" },
  { id: "Europe/London", label: "London (GMT/BST)", city: "London" },
  { id: "Europe/Paris", label: "Paris (CET/CEST)", city: "Paris" },
  { id: "Asia/Dubai", label: "Dubai (GST)", city: "Dubai" },
  { id: "Asia/Kolkata", label: "Mumbai (IST)", city: "Mumbai" },
  { id: "Asia/Shanghai", label: "Shanghai (CST)", city: "Shanghai" },
  { id: "Asia/Tokyo", label: "Tokyo (JST)", city: "Tokyo" },
  { id: "Australia/Sydney", label: "Sydney (AEST/AEDT)", city: "Sydney" },
  { id: "Pacific/Auckland", label: "Auckland (NZST/NZDT)", city: "Auckland" },
];

// ==================== Helpers ====================
function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function pad(n: number | string, len = 2): string {
  return String(n).padStart(len, "0");
}
function hslToHex(h: number, s: number, l: number): string {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const v = l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return Math.round(v * 255);
  };
  return `#${pad(f(0).toString(16))}${pad(f(8).toString(16))}${pad(f(4).toString(16))}`.toUpperCase();
}
function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}
function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
function toRoman(num: number): string {
  if (num < 1 || num > 3999 || !Number.isInteger(num)) return "Out of range (1-3999)";
  const lookup: [number, string][] = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
    [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
    [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
  ];
  let res = "";
  let n = num;
  for (const [v, s] of lookup) {
    while (n >= v) {
      res += s;
      n -= v;
    }
  }
  return res;
}
function fromRoman(s: string): number | null {
  const map: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  s = s.toUpperCase().trim();
  if (!/^[IVXLCDM]+$/.test(s)) return null;
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const cur = map[s[i]];
    const next = map[s[i + 1]];
    if (next && next > cur) {
      total += next - cur;
      i++;
    } else {
      total += cur;
    }
  }
  return total;
}
function isPrime(n: number): boolean {
  if (n < 2) return false;
  if (n < 4) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}
function factorize(n: number): number[] {
  const factors: number[] = [];
  let num = Math.abs(Math.floor(n));
  if (num < 2) return factors;
  let d = 2;
  while (d * d <= num) {
    while (num % d === 0) {
      factors.push(d);
      num = num / d;
    }
    d++;
  }
  if (num > 1) factors.push(num);
  return factors;
}
function reduceNum(n: number): number {
  while (n > 9 && n !== 11 && n !== 22 && n !== 33) {
    n = String(n).split("").reduce((s, d) => s + parseInt(d, 10), 0);
  }
  return n;
}
function lifePathNum(dateStr: string): number | null {
  const digits = dateStr.replace(/[^0-9]/g, "");
  if (!digits) return null;
  const sum = digits.split("").reduce((s, d) => s + parseInt(d, 10), 0);
  return reduceNum(sum);
}
function expressionNum(name: string): number | null {
  const cleaned = name.toUpperCase().replace(/[^A-Z]/g, "");
  if (!cleaned) return null;
  const sum = cleaned.split("").reduce((s, c) => s + (LETTER_VALUES[c] || 0), 0);
  return reduceNum(sum);
}
function soulUrgeNum(name: string): number | null {
  const vowels = "AEIOU";
  const cleaned = name.toUpperCase().replace(/[^A-Z]/g, "");
  if (!cleaned) return null;
  const sum = cleaned
    .split("")
    .filter((c) => vowels.includes(c))
    .reduce((s, c) => s + (LETTER_VALUES[c] || 0), 0);
  return reduceNum(sum);
}
function getZodiac(month: number, day: number) {
  for (const z of ZODIAC_SIGNS) {
    const [sm, sd] = z.start;
    const [em, ed] = z.end;
    if (sm === em) {
      if (month === sm && day >= sd && day <= ed) return z;
    } else {
      if ((month === sm && day >= sd) || (month === em && day <= ed)) return z;
    }
  }
  return ZODIAC_SIGNS[0];
}
function getChineseZodiac(year: number) {
  const idx = ((year - 2020) % 12 + 12) % 12;
  return { name: CHINESE_ZODIAC[idx], emblem: CHINESE_EMBLEMS[idx] };
}
function formatInTz(date: Date, tz: string, opts: Intl.DateTimeFormatOptions): string {
  try {
    return new Intl.DateTimeFormat("en-US", { ...opts, timeZone: tz }).format(date);
  } catch {
    return "Invalid timezone";
  }
}
function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

// ==================== Tool: randomNumber ====================
export const RandomNumber = () => {
  const [min, setMin] = useState("1");
  const [max, setMax] = useState("100");
  const [quantity, setQuantity] = useState("5");
  const [unique, setUnique] = useState(false);
  const [decimals, setDecimals] = useState(false);
  const [results, setResults] = useState<number[]>([]);

  const generate = () => {
    const minN = parseFloat(min) || 0;
    const maxN = parseFloat(max) || 0;
    const qty = Math.min(Math.max(parseInt(quantity, 10) || 1, 1), 1000);
    const lo = Math.min(minN, maxN);
    const hi = Math.max(minN, maxN);

    if (unique) {
      if (decimals) {
        const set = new Set<number>();
        let safety = 0;
        while (set.size < qty && safety < 100000) {
          const v = Math.random() * (hi - lo) + lo;
          set.add(parseFloat(v.toFixed(4)));
          safety++;
        }
        setResults(Array.from(set));
      } else {
        const range = Math.floor(hi - lo + 1);
        if (qty > range) {
          toast.error(`Cannot generate ${qty} unique integers from a range of only ${range}.`);
          return;
        }
        const pool = Array.from({ length: range }, (_, i) => Math.floor(lo) + i);
        setResults(shuffle(pool).slice(0, qty));
      }
    } else {
      const out: number[] = [];
      for (let i = 0; i < qty; i++) {
        if (decimals) {
          out.push(parseFloat((Math.random() * (hi - lo) + lo).toFixed(4)));
        } else {
          out.push(Math.floor(Math.random() * (hi - lo + 1)) + Math.floor(lo));
        }
      }
      setResults(out);
    }
    toast.success(`Generated ${qty} number(s)!`);
  };

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <NumberInput label="Minimum" value={min} onChange={setMin} placeholder="1" />
          <NumberInput label="Maximum" value={max} onChange={setMax} placeholder="100" />
          <NumberInput label="Quantity" value={quantity} onChange={setQuantity} placeholder="5" min={1} max={1000} />
        </div>
        <div className="flex flex-wrap items-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <Switch checked={unique} onCheckedChange={setUnique} id="rn-unique" />
            <Label htmlFor="rn-unique" className="text-sm cursor-pointer">Unique only</Label>
          </div>
          <div className="flex items-center gap-2">
            <Switch checked={decimals} onCheckedChange={setDecimals} id="rn-dec" />
            <Label htmlFor="rn-dec" className="text-sm cursor-pointer">Allow decimals</Label>
          </div>
          <Button onClick={generate} className="ml-auto bg-emerald-600 hover:bg-emerald-700 gap-1.5">
            <Dice5 className="h-4 w-4" /> Generate
          </Button>
        </div>
      </div>

      {results.length > 0 && (
        <div className={cardCls}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Results ({results.length})</h3>
            <CopyButton text={results.join(", ")} label="Copy all" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2 max-h-80 overflow-y-auto">
            {results.map((n, i) => (
              <div
                key={i}
                className="rounded-lg bg-emerald-50 dark:bg-emerald-950/30 px-3 py-2 text-center font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 cursor-pointer transition"
                onClick={() => {
                  navigator.clipboard.writeText(String(n));
                  toast.success(`Copied: ${n}`);
                }}
              >
                {n}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: randomName ====================
export const RandomName = () => {
  const [gender, setGender] = useState<"male" | "female" | "any">("any");
  const [quantity, setQuantity] = useState("5");
  const [results, setResults] = useState<string[]>([]);

  const generate = () => {
    const qty = Math.min(Math.max(parseInt(quantity, 10) || 1, 1), 500);
    const pool: string[] =
      gender === "male" ? MALE_NAMES : gender === "female" ? FEMALE_NAMES : [...MALE_NAMES, ...FEMALE_NAMES];
    const out: string[] = [];
    for (let i = 0; i < qty; i++) {
      out.push(`${randomItem(pool)} ${randomItem(LAST_NAMES)}`);
    }
    setResults(out);
    toast.success(`Generated ${qty} name(s)!`);
  };

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ToolField label="Gender">
            <Select value={gender} onValueChange={(v) => setGender(v as typeof gender)}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any</SelectItem>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
              </SelectContent>
            </Select>
          </ToolField>
          <NumberInput label="Quantity" value={quantity} onChange={setQuantity} placeholder="5" min={1} max={500} />
        </div>
        <Button onClick={generate} className="mt-4 bg-emerald-600 hover:bg-emerald-700 gap-1.5">
          <Shuffle className="h-4 w-4" /> Generate Names
        </Button>
      </div>

      {results.length > 0 && (
        <div className={cardCls}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Generated Names ({results.length})</h3>
            <CopyButton text={results.join("\n")} label="Copy all" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-80 overflow-y-auto">
            {results.map((n, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-lg bg-emerald-50 dark:bg-emerald-950/30 px-3 py-2 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 cursor-pointer transition"
                onClick={() => {
                  navigator.clipboard.writeText(n);
                  toast.success(`Copied: ${n}`);
                }}
              >
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{n}</span>
                <Badge variant="secondary" className="text-xs">{i + 1}</Badge>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: randomQuote ====================
export const RandomQuote = () => {
  const [idx, setIdx] = useState(() => Math.floor(Math.random() * QUOTES.length));

  const generate = () => {
    let next = idx;
    while (next === idx && QUOTES.length > 1) {
      next = Math.floor(Math.random() * QUOTES.length);
    }
    setIdx(next);
  };

  const q = QUOTES[idx];

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <Button onClick={generate} className="bg-emerald-600 hover:bg-emerald-700 gap-1.5">
          <Sparkles className="h-4 w-4" /> New Quote
        </Button>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-8 dark:border-emerald-900 dark:from-emerald-950/40 dark:via-slate-900 dark:to-teal-950/40">
        <div className="absolute -top-4 -left-2 text-9xl font-serif text-emerald-200/40 dark:text-emerald-800/40 select-none">"</div>
        <div className="relative">
          <p className="text-xl md:text-2xl font-medium leading-relaxed text-slate-800 dark:text-slate-100">{q.text}</p>
          <div className="mt-4 flex items-center gap-3">
            <div className="h-px flex-1 bg-emerald-200 dark:bg-emerald-800" />
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">— {q.author}</p>
          </div>
        </div>
        <div className="absolute -bottom-4 -right-2 text-9xl font-serif text-emerald-200/40 dark:text-emerald-800/40 select-none rotate-180">"</div>
      </div>

      <div className="flex justify-end">
        <CopyButton text={`${q.text} — ${q.author}`} label="Copy quote" />
      </div>

      <InfoBanner type="info">
        Quote {idx + 1} of {QUOTES.length}. Click "New Quote" for another dose of inspiration.
      </InfoBanner>
    </div>
  );
};

// ==================== Tool: randomColor ====================
export const RandomColor = () => {
  const [quantity, setQuantity] = useState("5");
  const [format, setFormat] = useState<"hex" | "rgb" | "hsl">("hex");
  const [harmony, setHarmony] = useState<"random" | "analogous" | "complementary">("random");
  const [colors, setColors] = useState<{ h: number; s: number; l: number }[]>(() =>
    Array.from({ length: 5 }, () => ({
      h: Math.floor(Math.random() * 360),
      s: 40 + Math.floor(Math.random() * 50),
      l: 35 + Math.floor(Math.random() * 40),
    }))
  );

  const formatColor = (c: { h: number; s: number; l: number }): string => {
    if (format === "hex") return hslToHex(c.h, c.s, c.l);
    if (format === "rgb") {
      const [r, g, b] = hslToRgb(c.h, c.s, c.l);
      return `rgb(${r}, ${g}, ${b})`;
    }
    return `hsl(${Math.round(c.h)}, ${Math.round(c.s)}%, ${Math.round(c.l)}%)`;
  };

  const generate = () => {
    const qty = Math.min(Math.max(parseInt(quantity, 10) || 1, 1), 20);
    const out: { h: number; s: number; l: number }[] = [];
    const baseH = Math.floor(Math.random() * 360);
    const baseS = 50 + Math.floor(Math.random() * 40);
    const baseL = 40 + Math.floor(Math.random() * 30);
    for (let i = 0; i < qty; i++) {
      if (harmony === "analogous") {
        out.push({ h: (baseH + i * 30) % 360, s: baseS, l: baseL });
      } else if (harmony === "complementary") {
        out.push({ h: i % 2 === 0 ? baseH : (baseH + 180) % 360, s: baseS, l: baseL });
      } else {
        out.push({
          h: Math.floor(Math.random() * 360),
          s: 40 + Math.floor(Math.random() * 50),
          l: 35 + Math.floor(Math.random() * 40),
        });
      }
    }
    setColors(out);
    toast.success(`Generated ${qty} color(s)!`);
  };

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <NumberInput label="Quantity" value={quantity} onChange={setQuantity} placeholder="5" min={1} max={20} />
          <ToolField label="Format">
            <Select value={format} onValueChange={(v) => setFormat(v as typeof format)}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="hex">HEX</SelectItem>
                <SelectItem value="rgb">RGB</SelectItem>
                <SelectItem value="hsl">HSL</SelectItem>
              </SelectContent>
            </Select>
          </ToolField>
          <ToolField label="Palette Harmony">
            <Select value={harmony} onValueChange={(v) => setHarmony(v as typeof harmony)}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="random">Random</SelectItem>
                <SelectItem value="analogous">Analogous</SelectItem>
                <SelectItem value="complementary">Complementary</SelectItem>
              </SelectContent>
            </Select>
          </ToolField>
        </div>
        <Button onClick={generate} className="mt-4 bg-emerald-600 hover:bg-emerald-700 gap-1.5">
          <Shuffle className="h-4 w-4" /> Generate Colors
        </Button>
      </div>

      {colors.length > 0 && (
        <div className={cardCls}>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Color Palette</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {colors.map((c, i) => {
              const hex = hslToHex(c.h, c.s, c.l);
              const code = formatColor(c);
              return (
                <div
                  key={i}
                  className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700 cursor-pointer hover:shadow-md transition"
                  onClick={() => {
                    navigator.clipboard.writeText(code);
                    toast.success(`Copied: ${code}`);
                  }}
                >
                  <div className="h-20 w-full" style={{ backgroundColor: hex }} />
                  <div className="p-2 text-center">
                    <p className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">{code}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: randomIp ====================
export const RandomIp = () => {
  const [quantity, setQuantity] = useState("5");
  const [format, setFormat] = useState<"v4" | "v4-port" | "v6">("v4");
  const [results, setResults] = useState<string[]>([]);

  const genIp = (): string => {
    if (format === "v4") {
      return `${1 + Math.floor(Math.random() * 254)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${1 + Math.floor(Math.random() * 254)}`;
    }
    if (format === "v4-port") {
      return `${1 + Math.floor(Math.random() * 254)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${1 + Math.floor(Math.random() * 254)}:${1024 + Math.floor(Math.random() * 64511)}`;
    }
    const hex = () => Math.floor(Math.random() * 65536).toString(16).padStart(4, "0");
    return `${hex()}:${hex()}:${hex()}:${hex()}:${hex()}:${hex()}:${hex()}:${hex()}`;
  };

  const generate = () => {
    const qty = Math.min(Math.max(parseInt(quantity, 10) || 1, 1), 500);
    setResults(Array.from({ length: qty }, () => genIp()));
    toast.success(`Generated ${qty} IP(s)!`);
  };

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <NumberInput label="Quantity" value={quantity} onChange={setQuantity} placeholder="5" min={1} max={500} />
          <ToolField label="Format">
            <Select value={format} onValueChange={(v) => setFormat(v as typeof format)}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="v4">IPv4</SelectItem>
                <SelectItem value="v4-port">IPv4 with port</SelectItem>
                <SelectItem value="v6">IPv6</SelectItem>
              </SelectContent>
            </Select>
          </ToolField>
        </div>
        <Button onClick={generate} className="mt-4 bg-emerald-600 hover:bg-emerald-700 gap-1.5">
          <Shuffle className="h-4 w-4" /> Generate IPs
        </Button>
      </div>

      {results.length > 0 && (
        <div className={cardCls}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Results ({results.length})</h3>
            <CopyButton text={results.join("\n")} label="Copy all" />
          </div>
          <div className="space-y-1.5 max-h-80 overflow-y-auto font-mono text-sm">
            {results.map((ip, i) => (
              <div
                key={i}
                className="rounded bg-emerald-50 dark:bg-emerald-950/30 px-3 py-1.5 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 cursor-pointer transition"
                onClick={() => {
                  navigator.clipboard.writeText(ip);
                  toast.success(`Copied: ${ip}`);
                }}
              >
                {ip}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: randomEmail ====================
export const RandomEmail = () => {
  const [quantity, setQuantity] = useState("5");
  const [domain, setDomain] = useState("");
  const [useCustom, setUseCustom] = useState(false);
  const [results, setResults] = useState<string[]>([]);

  const DOMAINS = ["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "proton.me", "icloud.com", "example.com"];

  const generate = () => {
    const qty = Math.min(Math.max(parseInt(quantity, 10) || 1, 1), 500);
    const pool = [...MALE_NAMES, ...FEMALE_NAMES].map((n) => n.toLowerCase());
    const out: string[] = [];
    for (let i = 0; i < qty; i++) {
      const u = randomItem(pool) + Math.floor(Math.random() * 1000);
      const d = useCustom && domain ? domain : randomItem(DOMAINS);
      out.push(`${u}@${d}`);
    }
    setResults(out);
    toast.success(`Generated ${qty} email(s)!`);
  };

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <NumberInput label="Quantity" value={quantity} onChange={setQuantity} placeholder="5" min={1} max={500} />
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Switch checked={useCustom} onCheckedChange={setUseCustom} id="email-custom" />
              <Label htmlFor="email-custom" className="text-sm cursor-pointer">Use custom domain</Label>
            </div>
            <Input
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="example.com"
              disabled={!useCustom}
            />
          </div>
        </div>
        <Button onClick={generate} className="mt-4 bg-emerald-600 hover:bg-emerald-700 gap-1.5">
          <Shuffle className="h-4 w-4" /> Generate Emails
        </Button>
      </div>

      {results.length > 0 && (
        <div className={cardCls}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Results ({results.length})</h3>
            <CopyButton text={results.join("\n")} label="Copy all" />
          </div>
          <div className="space-y-1.5 max-h-80 overflow-y-auto font-mono text-sm">
            {results.map((e, i) => (
              <div
                key={i}
                className="rounded bg-emerald-50 dark:bg-emerald-950/30 px-3 py-1.5 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 cursor-pointer transition"
                onClick={() => {
                  navigator.clipboard.writeText(e);
                  toast.success(`Copied: ${e}`);
                }}
              >
                {e}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: randomString ====================
export const RandomString = () => {
  const [length, setLength] = useState("16");
  const [quantity, setQuantity] = useState("5");
  const [opts, setOpts] = useState({ lower: true, upper: true, numbers: true, symbols: false, custom: false });
  const [custom, setCustom] = useState("");
  const [results, setResults] = useState<string[]>([]);

  const generate = () => {
    const len = Math.min(Math.max(parseInt(length, 10) || 1, 1), 256);
    const qty = Math.min(Math.max(parseInt(quantity, 10) || 1, 1), 500);
    let chars = "";
    if (opts.lower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (opts.upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (opts.numbers) chars += "0123456789";
    if (opts.symbols) chars += "!@#$%^&*()-_=+[]{};:,.<>?";
    if (opts.custom && custom) chars += custom;
    if (!chars) {
      toast.error("Select at least one character set.");
      return;
    }
    const out: string[] = [];
    for (let i = 0; i < qty; i++) {
      let s = "";
      for (let j = 0; j < len; j++) {
        s += chars[Math.floor(Math.random() * chars.length)];
      }
      out.push(s);
    }
    setResults(out);
    toast.success(`Generated ${qty} string(s)!`);
  };

  const toggle = (key: keyof typeof opts) => setOpts((o) => ({ ...o, [key]: !o[key] }));

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <NumberInput label="Length" value={length} onChange={setLength} placeholder="16" min={1} max={256} />
          <NumberInput label="Quantity" value={quantity} onChange={setQuantity} placeholder="5" min={1} max={500} />
        </div>
        <div className="mt-4">
          <Label className="text-sm font-medium text-slate-700 dark:text-slate-300">Character Sets</Label>
          <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { k: "lower", l: "Lowercase (a-z)" },
              { k: "upper", l: "Uppercase (A-Z)" },
              { k: "numbers", l: "Numbers (0-9)" },
              { k: "symbols", l: "Symbols (!@#$)" },
              { k: "custom", l: "Custom set" },
            ].map((o) => (
              <label key={o.k} className="flex items-center gap-2 cursor-pointer">
                <Checkbox checked={opts[o.k as keyof typeof opts]} onCheckedChange={() => toggle(o.k as keyof typeof opts)} />
                <span className="text-sm">{o.l}</span>
              </label>
            ))}
          </div>
          {opts.custom && (
            <Input
              className="mt-2"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              placeholder="Enter custom characters"
            />
          )}
        </div>
        <Button onClick={generate} className="mt-4 bg-emerald-600 hover:bg-emerald-700 gap-1.5">
          <Shuffle className="h-4 w-4" /> Generate Strings
        </Button>
      </div>

      {results.length > 0 && (
        <div className={cardCls}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Results ({results.length})</h3>
            <CopyButton text={results.join("\n")} label="Copy all" />
          </div>
          <div className="space-y-1.5 max-h-80 overflow-y-auto">
            {results.map((s, i) => (
              <div
                key={i}
                className="rounded bg-emerald-50 dark:bg-emerald-950/30 px-3 py-1.5 font-mono text-xs text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 cursor-pointer transition break-all"
                onClick={() => {
                  navigator.clipboard.writeText(s);
                  toast.success("Copied!");
                }}
              >
                {s}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: randomUsername ====================
export const RandomUsername = () => {
  const [style, setStyle] = useState<"gamer" | "professional" | "social">("gamer");
  const [quantity, setQuantity] = useState("5");
  const [maxLen, setMaxLen] = useState("16");
  const [results, setResults] = useState<string[]>([]);

  const GAMER_PREFIX = ["xX","Pro","Dark","Epic","Toxic","Savage","Phantom","Shadow","Ninja","Cyber","Mega","Ultra","Hyper","Iron","Steel"];
  const GAMER_SUFFIX = ["Gamer","Killer","Sniper","Slayer","Legend","Wolf","Dragon","Ghoul","Reaper","Storm","Blade","Vortex","Hunter","Strike"];
  const PROFESSIONAL = ["alex","jordan","taylor","morgan","casey","riley","sam","jamie","drew","quinn","blake","emery","finley","hayden","parker"];
  const SOCIAL_EMOJI = ["_","x","_","_",""]; // mostly underscores
  const SOCIAL_WORDS = ["wanderer","dreamer","creator","explorer","wanderlust","vibes","aesthetic","cozy","sunny","moon","cloud","star","petal","blossom"];

  const genName = (): string => {
    let name = "";
    if (style === "gamer") {
      name = `${randomItem(GAMER_PREFIX)}${randomItem([...MALE_NAMES, ...FEMALE_NAMES])}${randomItem(GAMER_SUFFIX)}${Math.floor(Math.random() * 999)}`;
    } else if (style === "professional") {
      name = `${randomItem(PROFESSIONAL)}.${randomItem(LAST_NAMES).toLowerCase()}${Math.floor(Math.random() * 100)}`;
    } else {
      name = `${randomItem([...MALE_NAMES, ...FEMALE_NAMES]).toLowerCase()}${randomItem(SOCIAL_EMOJI)}${randomItem(SOCIAL_WORDS)}`;
    }
    const max = Math.min(Math.max(parseInt(maxLen, 10) || 16, 4), 32);
    return name.slice(0, max);
  };

  const generate = () => {
    const qty = Math.min(Math.max(parseInt(quantity, 10) || 1, 1), 500);
    setResults(Array.from({ length: qty }, () => genName()));
    toast.success(`Generated ${qty} username(s)!`);
  };

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <ToolField label="Style">
            <Select value={style} onValueChange={(v) => setStyle(v as typeof style)}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="gamer">Gamer</SelectItem>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="social">Social</SelectItem>
              </SelectContent>
            </Select>
          </ToolField>
          <NumberInput label="Quantity" value={quantity} onChange={setQuantity} placeholder="5" min={1} max={500} />
          <NumberInput label="Max length" value={maxLen} onChange={setMaxLen} placeholder="16" min={4} max={32} />
        </div>
        <Button onClick={generate} className="mt-4 bg-emerald-600 hover:bg-emerald-700 gap-1.5">
          <Shuffle className="h-4 w-4" /> Generate Usernames
        </Button>
      </div>

      {results.length > 0 && (
        <div className={cardCls}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Usernames ({results.length})</h3>
            <CopyButton text={results.join("\n")} label="Copy all" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-80 overflow-y-auto">
            {results.map((u, i) => (
              <div
                key={i}
                className="rounded bg-emerald-50 dark:bg-emerald-950/30 px-3 py-2 font-mono text-sm text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 cursor-pointer transition"
                onClick={() => {
                  navigator.clipboard.writeText(u);
                  toast.success(`Copied: ${u}`);
                }}
              >
                {u}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: randomWord ====================
export const RandomWord = () => {
  const [quantity, setQuantity] = useState("10");
  const [minLen, setMinLen] = useState("3");
  const [maxLen, setMaxLen] = useState("10");
  const [results, setResults] = useState<string[]>([]);

  const generate = () => {
    const qty = Math.min(Math.max(parseInt(quantity, 10) || 1, 1), 500);
    const mn = Math.max(parseInt(minLen, 10) || 1, 1);
    const mx = Math.max(parseInt(maxLen, 10) || 100, mn);
    const pool = WORDS.filter((w) => w.length >= mn && w.length <= mx);
    if (pool.length === 0) {
      toast.error("No words match the length criteria. Try wider range.");
      return;
    }
    setResults(Array.from({ length: qty }, () => randomItem(pool)));
    toast.success(`Generated ${qty} word(s)!`);
  };

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <NumberInput label="Quantity" value={quantity} onChange={setQuantity} placeholder="10" min={1} max={500} />
          <NumberInput label="Min length" value={minLen} onChange={setMinLen} placeholder="3" min={1} />
          <NumberInput label="Max length" value={maxLen} onChange={setMaxLen} placeholder="10" min={1} />
        </div>
        <Button onClick={generate} className="mt-4 bg-emerald-600 hover:bg-emerald-700 gap-1.5">
          <Shuffle className="h-4 w-4" /> Generate Words
        </Button>
      </div>

      {results.length > 0 && (
        <div className={cardCls}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Words ({results.length})</h3>
            <CopyButton text={results.join(", ")} label="Copy all" />
          </div>
          <div className="flex flex-wrap gap-2 max-h-80 overflow-y-auto">
            {results.map((w, i) => (
              <span
                key={i}
                className="rounded-full bg-emerald-50 dark:bg-emerald-950/30 px-3 py-1 text-sm font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 cursor-pointer transition"
                onClick={() => {
                  navigator.clipboard.writeText(w);
                  toast.success(`Copied: ${w}`);
                }}
              >
                {w}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: randomMac ====================
export const RandomMac = () => {
  const [quantity, setQuantity] = useState("5");
  const [sep, setSep] = useState<":" | "-">(":");
  const [upper, setUpper] = useState(true);
  const [results, setResults] = useState<string[]>([]);

  const generate = () => {
    const qty = Math.min(Math.max(parseInt(quantity, 10) || 1, 1), 500);
    const out: string[] = [];
    for (let i = 0; i < qty; i++) {
      const parts: string[] = [];
      for (let j = 0; j < 6; j++) {
        const h = Math.floor(Math.random() * 256).toString(16).padStart(2, "0");
        parts.push(upper ? h.toUpperCase() : h.toLowerCase());
      }
      out.push(parts.join(sep));
    }
    setResults(out);
    toast.success(`Generated ${qty} MAC address(es)!`);
  };

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <NumberInput label="Quantity" value={quantity} onChange={setQuantity} placeholder="5" min={1} max={500} />
          <ToolField label="Separator">
            <Select value={sep} onValueChange={(v) => setSep(v as typeof sep)}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value=":">Colon (:)</SelectItem>
                <SelectItem value="-">Hyphen (-)</SelectItem>
              </SelectContent>
            </Select>
          </ToolField>
        </div>
        <div className="flex items-center gap-2 mt-4">
          <Switch checked={upper} onCheckedChange={setUpper} id="mac-upper" />
          <Label htmlFor="mac-upper" className="text-sm cursor-pointer">Uppercase</Label>
          <Button onClick={generate} className="ml-auto bg-emerald-600 hover:bg-emerald-700 gap-1.5">
            <Shuffle className="h-4 w-4" /> Generate MACs
          </Button>
        </div>
      </div>

      {results.length > 0 && (
        <div className={cardCls}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Results ({results.length})</h3>
            <CopyButton text={results.join("\n")} label="Copy all" />
          </div>
          <div className="space-y-1.5 max-h-80 overflow-y-auto font-mono text-sm">
            {results.map((m, i) => (
              <div
                key={i}
                className="rounded bg-emerald-50 dark:bg-emerald-950/30 px-3 py-1.5 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 cursor-pointer transition"
                onClick={() => {
                  navigator.clipboard.writeText(m);
                  toast.success(`Copied: ${m}`);
                }}
              >
                {m}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: randomSentence ====================
export const RandomSentence = () => {
  const [quantity, setQuantity] = useState("3");
  const [minWords, setMinWords] = useState("5");
  const [maxWords, setMaxWords] = useState("12");
  const [results, setResults] = useState<string[]>([]);

  const generate = () => {
    const qty = Math.min(Math.max(parseInt(quantity, 10) || 1, 1), 100);
    const mn = Math.max(parseInt(minWords, 10) || 5, 2);
    const mx = Math.max(parseInt(maxWords, 10) || 10, mn);
    const out: string[] = [];
    for (let i = 0; i < qty; i++) {
      const n = mn + Math.floor(Math.random() * (mx - mn + 1));
      const words: string[] = [];
      for (let j = 0; j < n; j++) words.push(randomItem(WORDS));
      let s = words.join(" ");
      s = s.charAt(0).toUpperCase() + s.slice(1) + ".";
      out.push(s);
    }
    setResults(out);
    toast.success(`Generated ${qty} sentence(s)!`);
  };

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <NumberInput label="Quantity" value={quantity} onChange={setQuantity} placeholder="3" min={1} max={100} />
          <NumberInput label="Min words" value={minWords} onChange={setMinWords} placeholder="5" min={2} />
          <NumberInput label="Max words" value={maxWords} onChange={setMaxWords} placeholder="12" min={2} />
        </div>
        <Button onClick={generate} className="mt-4 bg-emerald-600 hover:bg-emerald-700 gap-1.5">
          <Shuffle className="h-4 w-4" /> Generate Sentences
        </Button>
      </div>

      {results.length > 0 && (
        <div className={cardCls}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Sentences ({results.length})</h3>
            <CopyButton text={results.join("\n")} label="Copy all" />
          </div>
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {results.map((s, i) => (
              <div
                key={i}
                className="rounded-lg bg-emerald-50 dark:bg-emerald-950/30 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 cursor-pointer transition"
                onClick={() => {
                  navigator.clipboard.writeText(s);
                  toast.success("Copied!");
                }}
              >
                <span className="text-emerald-600 font-semibold mr-2">{i + 1}.</span>{s}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: currentTime ====================
export const CurrentTime = () => {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const initial = setTimeout(() => setNow(new Date()), 0);
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => {
      clearTimeout(initial);
      clearInterval(id);
    };
  }, []);

  const cities = [
    { tz: "UTC", label: "UTC" },
    { tz: "America/New_York", label: "New York" },
    { tz: "America/Los_Angeles", label: "Los Angeles" },
    { tz: "Europe/London", label: "London" },
    { tz: "Europe/Paris", label: "Paris" },
    { tz: "Asia/Dubai", label: "Dubai" },
    { tz: "Asia/Tokyo", label: "Tokyo" },
    { tz: "Australia/Sydney", label: "Sydney" },
  ];

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
          <Clock className="h-5 w-5" />
          <span className="text-sm font-semibold uppercase tracking-wider">Current Time</span>
        </div>
        {now ? (
          <div className="mt-4 text-center">
            <p className="text-4xl sm:text-6xl font-mono font-bold text-slate-900 dark:text-white tracking-tight">
              {formatInTz(now, "UTC", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })}
            </p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {formatInTz(now, "UTC", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>
        ) : (
          <div className="mt-4 text-center text-slate-400">Loading...</div>
        )}
      </div>

      {now && (
        <div className={cardCls}>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Multiple Formats</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <ToolResult label="12-hour" value={formatInTz(now, "UTC", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true })} />
            <ToolResult label="24-hour" value={formatInTz(now, "UTC", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })} />
            <ToolResult label="ISO 8601" value={now.toISOString()} />
            <ToolResult label="Unix timestamp" value={String(Math.floor(now.getTime() / 1000))} />
          </div>
        </div>
      )}

      {now && (
        <div className={cardCls}>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">World Clock</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
            {cities.map((c) => (
              <div key={c.tz} className="rounded-lg border border-slate-200 dark:border-slate-700 p-3">
                <p className="text-xs text-slate-500 dark:text-slate-400">{c.label}</p>
                <p className="font-mono text-lg font-semibold text-emerald-700 dark:text-emerald-300">
                  {formatInTz(now, c.tz, { hour: "2-digit", minute: "2-digit", hour12: false })}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {formatInTz(now, c.tz, { month: "short", day: "numeric" })}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: countdownTimer ====================
export const CountdownTimer = () => {
  const [target, setTarget] = useState("");
  const [remaining, setRemaining] = useState<{ d: number; h: number; m: number; s: number } | null>(null);
  const [totalMs, setTotalMs] = useState(0);

  useEffect(() => {
    if (!target) return;
    const id = setInterval(() => {
      const now = Date.now();
      const tgt = new Date(target).getTime();
      const diff = tgt - now;
      if (diff <= 0) {
        setRemaining({ d: 0, h: 0, m: 0, s: 0 });
        clearInterval(id);
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setRemaining({ d, h, m, s });
    }, 1000);
    return () => clearInterval(id);
  }, [target, totalMs]);

  const setTargetDate = (date: Date) => {
    setTotalMs(date.getTime() - Date.now());
    setTarget(date.toISOString().slice(0, 16));
  };

  const presets = [
    { label: "New Year", fn: () => setTargetDate(new Date(new Date().getFullYear() + 1, 0, 1, 0, 0)) },
    { label: "+1 Day", fn: () => setTargetDate(new Date(Date.now() + 86400000)) },
    { label: "+1 Week", fn: () => setTargetDate(new Date(Date.now() + 7 * 86400000)) },
    { label: "+1 Month", fn: () => setTargetDate(new Date(Date.now() + 30 * 86400000)) },
  ];

  const progressPct = totalMs > 0 ? Math.min(100, Math.max(0, ((totalMs - (remaining ? remaining.d * 86400000 + remaining.h * 3600000 + remaining.m * 60000 + remaining.s * 1000 : 0)) / totalMs) * 100)) : 0;

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <ToolField label="Target Date & Time">
          <Input type="datetime-local" value={target} onChange={(e) => {
            setTarget(e.target.value);
            if (e.target.value) {
              const t = new Date(e.target.value).getTime() - Date.now();
              setTotalMs(Math.max(0, t));
            }
          }} />
        </ToolField>
        <div className="flex flex-wrap gap-2 mt-3">
          {presets.map((p) => (
            <Button key={p.label} variant="outline" size="sm" onClick={p.fn} className="gap-1.5">
              <Clock className="h-3.5 w-3.5" /> {p.label}
            </Button>
          ))}
        </div>
      </div>

      {remaining && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { l: "Days", v: remaining.d },
              { l: "Hours", v: remaining.h },
              { l: "Minutes", v: remaining.m },
              { l: "Seconds", v: remaining.s },
            ].map((unit) => (
              <div key={unit.l} className="rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-4 text-center dark:border-emerald-900 dark:from-emerald-950/30 dark:to-teal-950/30">
                <p className="text-3xl sm:text-5xl font-bold font-mono text-emerald-700 dark:text-emerald-300">{pad(unit.v)}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">{unit.l}</p>
              </div>
            ))}
          </div>
          <div className={cardCls}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Progress</span>
              <span className="text-xs text-slate-400">{progressPct.toFixed(1)}%</span>
            </div>
            <Progress value={progressPct} className="h-2" />
          </div>
        </>
      )}

      {!target && (
        <InfoBanner type="info">Set a target date above, or pick a preset to start the countdown.</InfoBanner>
      )}
    </div>
  );
};

// ==================== Tool: stopwatch ====================
export const Stopwatch = () => {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0); // ms
  const [laps, setLaps] = useState<number[]>([]);
  const startRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    startRef.current = performance.now() - elapsed;
    const tick = () => {
      setElapsed(performance.now() - startRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [running]);

  const formatTime = (ms: number) => {
    const total = Math.floor(ms);
    const h = Math.floor(total / 3600000);
    const m = Math.floor((total % 3600000) / 60000);
    const s = Math.floor((total % 60000) / 1000);
    const mm = total % 1000;
    return `${pad(h)}:${pad(m)}:${pad(s)}.${pad(mm, 3)}`;
  };

  const handleLap = () => {
    setLaps((l) => [elapsed, ...l]);
  };
  const handleReset = () => {
    setRunning(false);
    setElapsed(0);
    setLaps([]);
  };

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <div className="text-center py-6">
          <p className="font-mono text-5xl sm:text-7xl font-bold text-emerald-700 dark:text-emerald-300">
            {formatTime(elapsed)}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            onClick={() => setRunning((r) => !r)}
            className="bg-emerald-600 hover:bg-emerald-700 gap-1.5"
          >
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? "Pause" : "Start"}
          </Button>
          <Button variant="outline" onClick={handleLap} disabled={!running} className="gap-1.5">
            <Flag className="h-4 w-4" /> Lap
          </Button>
          <Button variant="ghost" onClick={handleReset} className="gap-1.5">
            <RotateCcw className="h-4 w-4" /> Reset
          </Button>
        </div>
      </div>

      {laps.length > 0 && (
        <div className={cardCls}>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Laps ({laps.length})</h3>
          <div className="space-y-1.5 max-h-80 overflow-y-auto">
            {laps.map((lap, i) => {
              const prev = laps[i + 1] || 0;
              const delta = lap - prev;
              return (
                <div key={i} className="flex items-center justify-between rounded bg-slate-50 dark:bg-slate-950 px-3 py-2">
                  <span className="text-xs text-slate-500">Lap {laps.length - i}</span>
                  <span className="font-mono text-sm text-emerald-700 dark:text-emerald-300">+{formatTime(delta)}</span>
                  <span className="font-mono text-sm text-slate-700 dark:text-slate-300">{formatTime(lap)}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: timezoneConverter ====================
export const TimezoneConverter = () => {
  const [time, setTime] = useState(() => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
  });
  const [fromTz, setFromTz] = useState("UTC");
  const [toTz, setToTz] = useState("Asia/Tokyo");

  // Compute the source instant treating the entered wall-clock date/time as being in fromTz.
  const sourceInstant = useMemo(() => {
    if (!time) return null;
    try {
      const input = new Date(time);
      if (isNaN(input.getTime())) return null;
      const utcGuess = new Date(input.getTime());
      const fromParts = new Intl.DateTimeFormat("en-US", {
        timeZone: fromTz,
        year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hour12: false,
      }).formatToParts(utcGuess);
      const fParts: Record<string, string> = {};
      fromParts.forEach((p) => { if (p.type !== "literal") fParts[p.type] = p.value; });
      const wallTimeInTz = new Date(
        `${fParts.year}-${fParts.month}-${fParts.day}T${fParts.hour === "24" ? "00" : fParts.hour}:${fParts.minute}:00`
      );
      const offsetMs = utcGuess.getTime() - wallTimeInTz.getTime();
      return new Date(input.getTime() + offsetMs);
    } catch {
      return null;
    }
  }, [time, fromTz]);

  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const initial = setTimeout(() => setNow(new Date()), 0);
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => {
      clearTimeout(initial);
      clearInterval(id);
    };
  }, []);

  const cities = ["UTC", "America/New_York", "Europe/London", "Asia/Dubai", "Asia/Tokyo", "Australia/Sydney"];

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <ToolField label="Date & Time">
            <Input type="datetime-local" value={time} onChange={(e) => setTime(e.target.value)} />
          </ToolField>
          <ToolField label="From Timezone">
            <Select value={fromTz} onValueChange={setFromTz}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                {MAJOR_TIMEZONES.map((tz) => (
                  <SelectItem key={tz.id} value={tz.id}>{tz.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </ToolField>
          <ToolField label="To Timezone">
            <Select value={toTz} onValueChange={setToTz}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                {MAJOR_TIMEZONES.map((tz) => (
                  <SelectItem key={tz.id} value={tz.id}>{tz.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </ToolField>
        </div>
      </div>

      {sourceInstant && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{MAJOR_TIMEZONES.find(t=>t.id===fromTz)?.city || fromTz}</p>
            <p className="mt-1 font-mono text-lg font-bold text-slate-900 dark:text-white">
              {formatInTz(sourceInstant, fromTz, { weekday: "short", year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false })}
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-4 dark:border-emerald-900 dark:from-emerald-950/30 dark:to-teal-950/30">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">{MAJOR_TIMEZONES.find(t=>t.id===toTz)?.city || toTz}</p>
            <p className="mt-1 font-mono text-lg font-bold text-emerald-700 dark:text-emerald-300">
              {formatInTz(sourceInstant, toTz, { weekday: "short", year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false })}
            </p>
          </div>
        </div>
      )}

      {now && (
        <div className={cardCls}>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">World Clock (live)</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {cities.map((c) => (
              <div key={c} className="rounded-lg border border-slate-200 dark:border-slate-700 p-3">
                <p className="text-xs text-slate-500 dark:text-slate-400">{MAJOR_TIMEZONES.find(t=>t.id===c)?.city || c}</p>
                <p className="font-mono text-lg font-semibold text-emerald-700 dark:text-emerald-300">
                  {formatInTz(now, c, { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: unixConverter ====================
export const UnixConverter = () => {
  const [unixInput, setUnixInput] = useState(() => String(Math.floor(Date.now() / 1000)));
  const [dateInput, setDateInput] = useState(() => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 19);
  });

  const fromUnix = useMemo(() => {
    const n = parseInt(unixInput, 10);
    if (isNaN(n)) return null;
    // Auto-detect ms vs s
    const ms = unixInput.length >= 13 ? n : n * 1000;
    return new Date(ms);
  }, [unixInput]);

  const fromDateString = useMemo(() => {
    if (!dateInput) return null;
    const d = new Date(dateInput);
    return isNaN(d.getTime()) ? null : d;
  }, [dateInput]);

  const formats = (d: Date | null) => {
    if (!d) return [];
    return [
      { l: "UTC", v: d.toUTCString() },
      { l: "ISO 8601", v: d.toISOString() },
      { l: "Local", v: d.toString() },
      { l: "Unix (seconds)", v: String(Math.floor(d.getTime() / 1000)) },
      { l: "Unix (ms)", v: String(d.getTime()) },
      { l: "Relative", v: getRelative(d) },
    ];
  };

  const useCurrent = () => {
    const now = Math.floor(Date.now() / 1000);
    setUnixInput(String(now));
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    setDateInput(d.toISOString().slice(0, 19));
  };

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <Button onClick={useCurrent} variant="outline" size="sm" className="gap-1.5 mb-3">
          <Zap className="h-4 w-4" /> Use Current Time
        </Button>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ToolField label="Unix Timestamp" hint="Auto-detects seconds or milliseconds">
            <Input value={unixInput} onChange={(e) => setUnixInput(e.target.value)} placeholder="1700000000" />
          </ToolField>
          <ToolField label="Date & Time (local)">
            <Input type="datetime-local" step="1" value={dateInput} onChange={(e) => setDateInput(e.target.value)} />
          </ToolField>
        </div>
      </div>

      {fromUnix && (
        <div className={cardCls}>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">From Unix Timestamp</h3>
          <div className="space-y-2">
            {formats(fromUnix).map((f) => (
              <div key={f.l} className="flex items-center justify-between gap-2 rounded bg-slate-50 dark:bg-slate-950 px-3 py-2">
                <span className="text-xs text-slate-500 dark:text-slate-400">{f.l}</span>
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-sm text-slate-700 dark:text-slate-300 truncate">{f.v}</span>
                  <CopyButton text={f.v} label="" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {fromDateString && (
        <div className={cardCls}>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">From Date String</h3>
          <div className="space-y-2">
            {formats(fromDateString).map((f) => (
              <div key={f.l} className="flex items-center justify-between gap-2 rounded bg-slate-50 dark:bg-slate-950 px-3 py-2">
                <span className="text-xs text-slate-500 dark:text-slate-400">{f.l}</span>
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-sm text-slate-700 dark:text-slate-300 truncate">{f.v}</span>
                  <CopyButton text={f.v} label="" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

function getRelative(d: Date): string {
  const diff = d.getTime() - Date.now();
  const abs = Math.abs(diff);
  const sec = Math.floor(abs / 1000);
  const min = Math.floor(sec / 60);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  let str = "";
  if (day > 0) str = `${day} day${day !== 1 ? "s" : ""}`;
  else if (hr > 0) str = `${hr} hour${hr !== 1 ? "s" : ""}`;
  else if (min > 0) str = `${min} minute${min !== 1 ? "s" : ""}`;
  else str = `${sec} second${sec !== 1 ? "s" : ""}`;
  return diff >= 0 ? `in ${str}` : `${str} ago`;
}

// ==================== Tool: daysBetween ====================
export const DaysBetween = () => {
  const today = new Date().toISOString().slice(0, 10);
  const [start, setStart] = useState(today);
  const [end, setEnd] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().slice(0, 10);
  });
  const [includeEnd, setIncludeEnd] = useState(false);

  const result = useMemo(() => {
    if (!start || !end) return null;
    const s = new Date(start + "T00:00:00");
    const e = new Date(end + "T00:00:00");
    if (isNaN(s.getTime()) || isNaN(e.getTime())) return null;
    const adj = includeEnd ? 1 : 0;
    const ms = Math.abs(e.getTime() - s.getTime()) + adj * 86400000;
    const days = Math.floor(ms / 86400000);
    const hours = Math.floor(ms / 3600000);
    const minutes = Math.floor(ms / 60000);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30.4375);

    // Business days
    let business = 0;
    const cur = new Date(s);
    const end_ = new Date(e);
    const step = s <= e ? 1 : -1;
    while ((step > 0 && cur <= end_) || (step < 0 && cur >= end_)) {
      const day = cur.getDay();
      if (day !== 0 && day !== 6) business++;
      cur.setDate(cur.getDate() + step);
    }
    if (includeEnd && step > 0) {
      // already included
    }

    return { days, weeks, months, business, hours, minutes };
  }, [start, end, includeEnd]);

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ToolField label="Start Date">
            <Input type="date" value={start} onChange={(e) => setStart(e.target.value)} />
          </ToolField>
          <ToolField label="End Date">
            <Input type="date" value={end} onChange={(e) => setEnd(e.target.value)} />
          </ToolField>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <Switch checked={includeEnd} onCheckedChange={setIncludeEnd} id="include-end" />
          <Label htmlFor="include-end" className="text-sm cursor-pointer">Include end date</Label>
        </div>
      </div>

      {result && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <ToolResult label="Days" value={result.days} />
          <ToolResult label="Weeks" value={result.weeks} />
          <ToolResult label="Months" value={result.months} />
          <ToolResult label="Business Days" value={result.business} />
          <ToolResult label="Hours" value={result.hours} />
          <ToolResult label="Minutes" value={result.minutes} />
        </div>
      )}
    </div>
  );
};

// ==================== Tool: leapYear ====================
export const LeapYear = () => {
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [rangeStart, setRangeStart] = useState("2000");
  const [rangeEnd, setRangeEnd] = useState("2030");

  const isLeap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

  const yNum = parseInt(year, 10);
  const leap = !isNaN(yNum) ? isLeap(yNum) : null;

  const nextLeap = leap !== null ? (() => {
    let y = yNum + 1;
    while (!isLeap(y)) y++;
    return y;
  })() : null;
  const prevLeap = leap !== null ? (() => {
    let y = yNum - 1;
    while (!isLeap(y)) y--;
    return y;
  })() : null;

  const rs = parseInt(rangeStart, 10);
  const re = parseInt(rangeEnd, 10);
  const rangeLeaps: number[] = !isNaN(rs) && !isNaN(re) && rs <= re ? (() => {
    const out: number[] = [];
    for (let y = rs; y <= re; y++) if (isLeap(y)) out.push(y);
    return out;
  })() : [];

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <ToolField label="Enter a year">
          <Input type="number" value={year} onChange={(e) => setYear(e.target.value)} placeholder="2024" />
        </ToolField>
      </div>

      {leap !== null && (
        <div className={cn(cardCls, leap ? "border-emerald-300 dark:border-emerald-700" : "border-rose-300 dark:border-rose-800")}>
          <div className="text-center py-3">
            <p className="text-5xl mb-2">{leap ? "✅" : "❌"}</p>
            <p className="text-xl font-bold text-slate-900 dark:text-white">{yNum}</p>
            <p className={cn("text-lg font-semibold", leap ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>
              {leap ? "is a leap year" : "is NOT a leap year"}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-3">
            <div className="rounded-lg bg-slate-50 dark:bg-slate-950 p-3 text-center">
              <p className="text-xs text-slate-500">Previous leap year</p>
              <p className="text-lg font-bold text-slate-800 dark:text-slate-200">{prevLeap}</p>
            </div>
            <div className="rounded-lg bg-slate-50 dark:bg-slate-950 p-3 text-center">
              <p className="text-xs text-slate-500">Next leap year</p>
              <p className="text-lg font-bold text-slate-800 dark:text-slate-200">{nextLeap}</p>
            </div>
          </div>
        </div>
      )}

      <div className={cardCls}>
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Leap Years in Range</h3>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <NumberInput label="From" value={rangeStart} onChange={setRangeStart} placeholder="2000" />
          <NumberInput label="To" value={rangeEnd} onChange={setRangeEnd} placeholder="2030" />
        </div>
        {rangeLeaps.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {rangeLeaps.map((y) => (
              <span key={y} className="rounded-full bg-emerald-100 dark:bg-emerald-950/50 px-3 py-1 text-sm font-medium text-emerald-700 dark:text-emerald-300">{y}</span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-400">No leap years in this range.</p>
        )}
      </div>
    </div>
  );
};

// ==================== Tool: pomodoro ====================
export const Pomodoro = () => {
  const DURATIONS: Record<string, number> = {
    work: 25 * 60,
    "short-break": 5 * 60,
    "long-break": 15 * 60,
  };
  const PHASE_LABELS: Record<string, string> = {
    work: "Focus",
    "short-break": "Short Break",
    "long-break": "Long Break",
  };
  const PHASE_COLORS: Record<string, string> = {
    work: "text-emerald-600 dark:text-emerald-400",
    "short-break": "text-sky-600 dark:text-sky-400",
    "long-break": "text-violet-600 dark:text-violet-400",
  };

  const [phase, setPhase] = useState<"work" | "short-break" | "long-break">("work");
  const [timeLeft, setTimeLeft] = useState(DURATIONS.work);
  const [running, setRunning] = useState(false);
  const [cycles, setCycles] = useState(0);
  const phaseRef = useRef(phase);
  const cyclesRef = useRef(cycles);
  useEffect(() => {
    phaseRef.current = phase;
    cyclesRef.current = cycles;
  }, [phase, cycles]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          // Phase transition
          const curPhase = phaseRef.current;
          const curCycles = cyclesRef.current;
          if (curPhase === "work") {
            const newCycles = curCycles + 1;
            setCycles(newCycles);
            const nextPhase = newCycles % 4 === 0 ? "long-break" : "short-break";
            setPhase(nextPhase);
            toast.success(`Focus complete! Take a ${nextPhase === "long-break" ? "long" : "short"} break. 🌿`);
            return DURATIONS[nextPhase];
          } else {
            setPhase("work");
            toast.info("Break over. Time to focus! 🎯");
            return DURATIONS.work;
          }
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const reset = () => {
    setRunning(false);
    setPhase("work");
    setTimeLeft(DURATIONS.work);
    setCycles(0);
  };
  const skip = () => {
    setTimeLeft(1);
  };

  const total = DURATIONS[phase];
  const progress = ((total - timeLeft) / total) * 100;
  const m = Math.floor(timeLeft / 60);
  const s = timeLeft % 60;

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <div className="flex items-center justify-between mb-4">
          <Badge variant="outline" className={cn("text-sm font-semibold capitalize", PHASE_COLORS[phase])}>
            {PHASE_LABELS[phase]}
          </Badge>
          <Badge variant="secondary" className="gap-1">
            <Hash className="h-3 w-3" /> {cycles} cycles
          </Badge>
        </div>

        <div className="text-center py-6">
          <p className={cn("font-mono text-6xl sm:text-7xl font-bold", PHASE_COLORS[phase])}>
            {pad(m)}:{pad(s)}
          </p>
        </div>

        <Progress value={progress} className="h-2 mb-4" />

        <div className="flex flex-wrap justify-center gap-2">
          <Button onClick={() => setRunning((r) => !r)} className="bg-emerald-600 hover:bg-emerald-700 gap-1.5">
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? "Pause" : "Start"}
          </Button>
          <Button variant="outline" onClick={skip} className="gap-1.5">
            <ArrowRight className="h-4 w-4" /> Skip
          </Button>
          <Button variant="ghost" onClick={reset} className="gap-1.5">
            <RotateCcw className="h-4 w-4" /> Reset
          </Button>
        </div>
      </div>

      <InfoBanner type="info">
        <strong>How it works:</strong> 25 min focus → 5 min break → repeat. After 4 focus cycles, take a 15 min long break.
      </InfoBanner>
    </div>
  );
};

// ==================== Tool: imageCompressor ====================
export const ImageCompressor = () => {
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedUrl, setCompressedUrl] = useState<string | null>(null);
  const [compressedSize, setCompressedSize] = useState(0);
  const [quality, setQuality] = useState(0.7);
  const [format, setFormat] = useState<"image/jpeg" | "image/webp">("image/jpeg");
  const [loading, setLoading] = useState(false);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      return;
    }
    setOriginalUrl(URL.createObjectURL(file));
    setOriginalSize(file.size);
    setCompressedUrl(null);
    setCompressedSize(0);
    await compress(file);
  };

  const compress = async (file: File) => {
    setLoading(true);
    try {
      const img = await loadImage(URL.createObjectURL(file));
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);
      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          setCompressedUrl(URL.createObjectURL(blob));
          setCompressedSize(blob.size);
          setLoading(false);
        },
        format,
        quality
      );
    } catch {
      toast.error("Failed to compress image.");
      setLoading(false);
    }
  };

  const reCompress = async () => {
    if (!originalUrl) return;
    const resp = await fetch(originalUrl);
    const file = new File([await resp.blob()], "image", { type: "image/png" });
    await compress(file);
  };

  const savings = originalSize > 0 ? Math.max(0, (1 - compressedSize / originalSize) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <Label className="block">
          <div className="flex items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg cursor-pointer hover:border-emerald-500 transition">
            <div className="text-center">
              <Upload className="h-8 w-8 mx-auto text-slate-400" />
              <p className="mt-2 text-sm text-slate-500">Click to upload an image</p>
            </div>
          </div>
          <Input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleFile(f);
            }}
          />
        </Label>
      </div>

      {originalUrl && (
        <div className={cardCls}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <ToolField label="Format">
              <Select value={format} onValueChange={(v) => setFormat(v as typeof format)}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="image/jpeg">JPEG</SelectItem>
                  <SelectItem value="image/webp">WebP</SelectItem>
                </SelectContent>
              </Select>
            </ToolField>
            <ToolField label={`Quality: ${Math.round(quality * 100)}%`}>
              <Slider value={[quality * 100]} min={10} max={100} step={5} onValueChange={(v) => setQuality(v[0] / 100)} />
            </ToolField>
          </div>
          <Button onClick={reCompress} disabled={loading} className="mt-3 bg-emerald-600 hover:bg-emerald-700 gap-1.5">
            <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} /> Recompress
          </Button>
        </div>
      )}

      {originalUrl && compressedUrl && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className={cardCls}>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Original</p>
            <img src={originalUrl} alt="original" className="w-full h-40 object-contain rounded mb-2" />
            <p className="text-sm text-slate-600 dark:text-slate-400">{formatBytes(originalSize)}</p>
          </div>
          <div className={cardCls}>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 mb-2">Compressed</p>
            <img src={compressedUrl} alt="compressed" className="w-full h-40 object-contain rounded mb-2" />
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-600 dark:text-slate-400">{formatBytes(compressedSize)}</p>
              <Badge className="bg-emerald-600">-{savings.toFixed(1)}%</Badge>
            </div>
          </div>
        </div>
      )}

      {compressedUrl && (
        <a href={compressedUrl} download={`compressed.${format === "image/jpeg" ? "jpg" : "webp"}`}>
          <Button className="bg-emerald-600 hover:bg-emerald-700 gap-1.5">
            <Download className="h-4 w-4" /> Download Compressed
          </Button>
        </a>
      )}
    </div>
  );
};

// ==================== Tool: imageResizer ====================
export const ImageResizer = () => {
  const [imgUrl, setImgUrl] = useState<string | null>(null);
  const [origW, setOrigW] = useState(0);
  const [origH, setOrigH] = useState(0);
  const [width, setWidth] = useState("800");
  const [height, setHeight] = useState("600");
  const [keepAspect, setKeepAspect] = useState(true);
  const [outUrl, setOutUrl] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      return;
    }
    const url = URL.createObjectURL(file);
    setImgUrl(url);
    const img = await loadImage(url);
    setOrigW(img.naturalWidth);
    setOrigH(img.naturalHeight);
    setWidth(String(img.naturalWidth));
    setHeight(String(img.naturalHeight));
    setOutUrl(null);
  };

  const onWidthChange = (v: string) => {
    setWidth(v);
    if (keepAspect && origW > 0 && origH > 0) {
      const w = parseFloat(v);
      if (!isNaN(w)) setHeight(String(Math.round((w / origW) * origH)));
    }
  };
  const onHeightChange = (v: string) => {
    setHeight(v);
    if (keepAspect && origW > 0 && origH > 0) {
      const h = parseFloat(v);
      if (!isNaN(h)) setWidth(String(Math.round((h / origH) * origW)));
    }
  };

  const resize = async () => {
    if (!imgUrl) return;
    const img = await loadImage(imgUrl);
    const canvas = document.createElement("canvas");
    canvas.width = parseInt(width, 10) || 100;
    canvas.height = parseInt(height, 10) || 100;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (!blob) return;
      setOutUrl(URL.createObjectURL(blob));
      toast.success("Image resized!");
    }, "image/png");
  };

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <Label className="block">
          <div className="flex items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg cursor-pointer hover:border-emerald-500 transition">
            <div className="text-center">
              <Upload className="h-8 w-8 mx-auto text-slate-400" />
              <p className="mt-2 text-sm text-slate-500">Click to upload an image</p>
            </div>
          </div>
          <Input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
        </Label>
        {origW > 0 && <p className="mt-2 text-sm text-slate-500">Original: {origW} × {origH} px</p>}
      </div>

      {imgUrl && (
        <div className={cardCls}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <NumberInput label="Width (px)" value={width} onChange={onWidthChange} min={1} />
            <NumberInput label="Height (px)" value={height} onChange={onHeightChange} min={1} />
          </div>
          <div className="flex items-center gap-2 mt-3">
            <Switch checked={keepAspect} onCheckedChange={setKeepAspect} id="keep-aspect" />
            <Label htmlFor="keep-aspect" className="text-sm cursor-pointer">Maintain aspect ratio</Label>
            <Button onClick={resize} className="ml-auto bg-emerald-600 hover:bg-emerald-700 gap-1.5">
              <RefreshCw className="h-4 w-4" /> Resize
            </Button>
          </div>
        </div>
      )}

      {outUrl && (
        <div className={cardCls}>
          <img src={outUrl} alt="resized" className="w-full max-h-72 object-contain rounded mb-3" />
          <a href={outUrl} download="resized.png">
            <Button className="bg-emerald-600 hover:bg-emerald-700 gap-1.5">
              <Download className="h-4 w-4" /> Download Resized
            </Button>
          </a>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: imageRotator ====================
export const ImageRotator = () => {
  const [imgUrl, setImgUrl] = useState<string | null>(null);
  const [rotation, setRotation] = useState(0);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const [outUrl, setOutUrl] = useState<string | null>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      return;
    }
    setImgUrl(URL.createObjectURL(file));
    setOutUrl(null);
  };

  const apply = async () => {
    if (!imgUrl) return;
    const img = await loadImage(imgUrl);
    const canvas = document.createElement("canvas");
    const rad = (rotation * Math.PI) / 180;
    const swap = rotation === 90 || rotation === 270;
    canvas.width = swap ? img.naturalHeight : img.naturalWidth;
    canvas.height = swap ? img.naturalWidth : img.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(rad);
    ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
    ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
    canvas.toBlob((blob) => {
      if (!blob) return;
      setOutUrl(URL.createObjectURL(blob));
      toast.success("Image transformed!");
    }, "image/png");
  };

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <Label className="block">
          <div className="flex items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg cursor-pointer hover:border-emerald-500 transition">
            <div className="text-center">
              <Upload className="h-8 w-8 mx-auto text-slate-400" />
              <p className="mt-2 text-sm text-slate-500">Click to upload an image</p>
            </div>
          </div>
          <Input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
        </Label>
      </div>

      {imgUrl && (
        <div className={cardCls}>
          <div className="flex flex-wrap gap-2 mb-3">
            {[0, 90, 180, 270].map((r) => (
              <Button key={r} variant={rotation === r ? "default" : "outline"} size="sm" onClick={() => setRotation(r)} className={rotation === r ? "bg-emerald-600 hover:bg-emerald-700" : ""}>
                {r}°
              </Button>
            ))}
          </div>
          <ToolField label={`Custom rotation: ${rotation}°`}>
            <Slider value={[rotation]} min={0} max={360} step={1} onValueChange={(v) => setRotation(v[0])} />
          </ToolField>
          <div className="flex items-center gap-6 mt-3">
            <div className="flex items-center gap-2">
              <Switch checked={flipH} onCheckedChange={setFlipH} id="flip-h" />
              <Label htmlFor="flip-h" className="text-sm cursor-pointer">Flip Horizontal</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={flipV} onCheckedChange={setFlipV} id="flip-v" />
              <Label htmlFor="flip-v" className="text-sm cursor-pointer">Flip Vertical</Label>
            </div>
          </div>
          <Button onClick={apply} className="mt-3 bg-emerald-600 hover:bg-emerald-700 gap-1.5">
            <RefreshCw className="h-4 w-4" /> Apply
          </Button>
        </div>
      )}

      {imgUrl && (
        <div className={cardCls}>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Preview</p>
          <div className="w-full flex justify-center">
            <img
              src={imgUrl}
              alt="preview"
              className="max-h-56 object-contain"
              style={{
                transform: `rotate(${rotation}deg) scaleX(${flipH ? -1 : 1}) scaleY(${flipV ? -1 : 1})`,
              }}
            />
          </div>
        </div>
      )}

      {outUrl && (
        <a href={outUrl} download="rotated.png">
          <Button className="bg-emerald-600 hover:bg-emerald-700 gap-1.5">
            <Download className="h-4 w-4" /> Download
          </Button>
        </a>
      )}
    </div>
  );
};

// ==================== Tool: imageFormatConverter ====================
export const ImageFormatConverter = () => {
  const [imgUrl, setImgUrl] = useState<string | null>(null);
  const [sourceName, setSourceName] = useState<string>("");
  const [sourceSize, setSourceSize] = useState<number>(0);
  const [sourceDims, setSourceDims] = useState<{ w: number; h: number } | null>(null);
  const [format, setFormat] = useState<"image/png" | "image/jpeg" | "image/webp">("image/png");
  const [quality, setQuality] = useState(0.92);
  const [preserveDims, setPreserveDims] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [outUrl, setOutUrl] = useState<string | null>(null);
  const [outSize, setOutSize] = useState(0);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file.");
      return;
    }
    const url = URL.createObjectURL(file);
    setImgUrl(url);
    setSourceName(file.name);
    setSourceSize(file.size);
    setOutUrl(null);
    setOutSize(0);
    try {
      const img = await loadImage(url);
      setSourceDims({ w: img.naturalWidth, h: img.naturalHeight });
    } catch {
      setSourceDims(null);
    }
  };

  const resetAll = () => {
    setImgUrl(null);
    setSourceName("");
    setSourceSize(0);
    setSourceDims(null);
    setOutUrl(null);
    setOutSize(0);
  };

  const convert = async () => {
    if (!imgUrl) return;
    const img = await loadImage(imgUrl);
    const canvas = document.createElement("canvas");
    const targetW = preserveDims ? img.naturalWidth : Math.min(img.naturalWidth, 1920);
    const targetH = preserveDims
      ? img.naturalHeight
      : Math.round((img.naturalHeight / img.naturalWidth) * targetW);
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (format === "image/jpeg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(img, 0, 0, targetW, targetH);
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        setOutUrl(URL.createObjectURL(blob));
        setOutSize(blob.size);
        toast.success("Image converted successfully!");
      },
      format,
      format === "image/png" ? undefined : quality
    );
  };

  const ext = format === "image/png" ? "png" : format === "image/jpeg" ? "jpg" : "webp";
  const baseName = sourceName ? sourceName.replace(/\.[^.]+$/, "") : "converted";

  return (
    <div className="space-y-4">
      {/* Dashed Drag & Drop Zone */}
      <Label
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const f = e.dataTransfer.files?.[0];
          if (f) handleFile(f);
        }}
        className="block cursor-pointer"
      >
        <div
          className={`relative flex min-h-[210px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-all ${
            isDragging
              ? "border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30"
              : "border-slate-300/90 bg-slate-50/60 hover:border-emerald-500/70 hover:bg-emerald-50/30 dark:border-white/[0.14] dark:bg-[#091319] dark:hover:border-emerald-500/50 dark:hover:bg-[#0c1a22]"
          }`}
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-pattern-sm opacity-60 dark:opacity-35" />
          <div className="relative flex flex-col items-center">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-200 bg-violet-50 text-violet-600 shadow-xs dark:border-violet-400/25 dark:bg-violet-500/12 dark:text-violet-400">
              <Upload className="h-6 w-6" />
            </div>
            <p className="text-base font-semibold text-slate-900 dark:text-white">
              {sourceName ? sourceName : "Drag & drop your image here, or click to browse"}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {sourceName
                ? `${formatBytes(sourceSize)}${sourceDims ? ` · ${sourceDims.w}×${sourceDims.h}px` : ""} — Click or drop to replace`
                : "Supports JPG, PNG, WebP, GIF · Instant local conversion"}
            </p>
            <div className="mt-3.5 flex items-center gap-2 text-[11px] font-semibold">
              <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-slate-600 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-300">
                IMAGE
              </span>
              <ArrowLeftRight className="h-3.5 w-3.5 text-emerald-500" />
              <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/12 dark:text-emerald-300">
                {ext.toUpperCase()}
              </span>
            </div>
          </div>
        </div>
        <Input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
        />
      </Label>

      {/* Conversion Options Bar */}
      <div className="grid grid-cols-1 gap-5 rounded-xl border border-slate-200/90 bg-slate-50/70 p-4 md:grid-cols-[1fr_1fr_auto] md:items-end dark:border-white/[0.08] dark:bg-white/[0.03]">
        <div>
          <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Output Format
          </label>
          <Select value={format} onValueChange={(v) => { setFormat(v as typeof format); setOutUrl(null); }}>
            <SelectTrigger className="h-9 w-full bg-white dark:border-white/[0.1] dark:bg-[#0e1b22]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="image/png">PNG (Lossless)</SelectItem>
              <SelectItem value="image/jpeg">JPEG (Compact)</SelectItem>
              <SelectItem value="image/webp">WebP (Modern)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="md:border-r md:border-slate-200/80 md:pr-5 dark:md:border-white/[0.08]">
          <div className="mb-2 flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>{format === "image/png" ? "Compression" : "Quality"}</span>
            <span className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-white/[0.08] dark:text-slate-200">
              {format === "image/png" ? "Lossless" : `${Math.round(quality * 100)}%`}
            </span>
          </div>
          {format === "image/png" ? (
            <p className="flex h-9 items-center text-xs text-slate-600 dark:text-slate-400">
              Max quality with alpha support
            </p>
          ) : (
            <div className="flex h-9 items-center">
              <Slider
                value={[quality * 100]}
                min={10}
                max={100}
                step={5}
                onValueChange={(v) => setQuality(v[0] / 100)}
              />
            </div>
          )}
        </div>

        <label className="flex h-9 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-lg px-1 text-xs font-medium text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={preserveDims}
            onChange={(e) => setPreserveDims(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 accent-emerald-600"
          />
          Preserve original dimensions
        </label>
      </div>

      {/* Actions Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            onClick={convert}
            disabled={!imgUrl}
            className="h-9 gap-1.5 rounded-lg bg-emerald-600 px-4 text-xs font-semibold text-white hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-500 disabled:opacity-100 dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:disabled:bg-white/[0.08] dark:disabled:text-slate-400"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            Convert to {ext.toUpperCase()}
          </Button>
          {outUrl && (
            <a href={outUrl} download={`${baseName}.${ext}`}>
              <Button
                type="button"
                variant="outline"
                className="h-9 gap-1.5 rounded-lg border-emerald-200 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 dark:border-emerald-500/35 dark:text-emerald-300 dark:hover:bg-emerald-950/40"
              >
                <Download className="h-3.5 w-3.5" />
                Download {ext.toUpperCase()} ({formatBytes(outSize)})
              </Button>
            </a>
          )}
          {(imgUrl || outUrl) && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={resetAll}
              className="h-9 rounded-lg text-xs text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              Reset
            </Button>
          )}
        </div>

        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          100% Private · Processed locally in your browser
        </p>
      </div>

      {/* Preview Output */}
      {outUrl && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
          <img
            src={outUrl}
            alt="Converted preview"
            className="mx-auto max-h-80 w-full rounded-lg object-contain"
          />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-3 text-xs text-slate-600 dark:border-white/[0.08] dark:text-slate-400">
            <span>
              Original: <strong className="text-slate-900 dark:text-white">{formatBytes(sourceSize)}</strong>
              {" → "}
              Output ({ext.toUpperCase()}):{" "}
              <strong className="text-emerald-700 dark:text-emerald-400">{formatBytes(outSize)}</strong>
            </span>
            {sourceDims && (
              <span>
                {sourceDims.w}×{sourceDims.h}px
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: imageToBase64 ====================
export const ImageToBase64 = () => {
  const [imgUrl, setImgUrl] = useState<string | null>(null);
  const [base64, setBase64] = useState("");
  const [fileName, setFileName] = useState("image");

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      return;
    }
    setFileName(file.name.split(".")[0] || "image");
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setBase64(result);
      setImgUrl(result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <Label className="block">
          <div className="flex items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg cursor-pointer hover:border-emerald-500 transition">
            <div className="text-center">
              <Upload className="h-8 w-8 mx-auto text-slate-400" />
              <p className="mt-2 text-sm text-slate-500">Click to upload an image</p>
            </div>
          </div>
          <Input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
        </Label>
      </div>

      {imgUrl && (
        <div className={cardCls}>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Preview</p>
          <img src={imgUrl} alt="preview" className="max-h-56 mx-auto object-contain rounded" />
        </div>
      )}

      {base64 && (
        <div className={cardCls}>
          <div className="flex items-center justify-between mb-2">
            <Label className="text-sm font-medium">Base64 Data URI</Label>
            <div className="flex gap-2">
              <CopyButton text={base64} label="Copy" />
              <DownloadButton content={base64} filename={`${fileName}.txt`} label="Download" />
            </div>
          </div>
          <Textarea readOnly value={base64} className="min-h-[180px] font-mono text-xs bg-slate-50 dark:bg-slate-950" />
          <p className="mt-2 text-xs text-slate-400">{base64.length.toLocaleString()} characters</p>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: imageFilter ====================
export const ImageFilter = () => {
  const [imgUrl, setImgUrl] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    brightness: 100,
    contrast: 100,
    saturate: 100,
    grayscale: 0,
    sepia: 0,
    blur: 0,
    hueRotate: 0,
  });
  const [outUrl, setOutUrl] = useState<string | null>(null);

  const filterStr = useMemo(
    () =>
      `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturate}%) grayscale(${filters.grayscale}%) sepia(${filters.sepia}%) blur(${filters.blur}px) hue-rotate(${filters.hueRotate}deg)`,
    [filters]
  );

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      return;
    }
    setImgUrl(URL.createObjectURL(file));
    setOutUrl(null);
  };

  const apply = async () => {
    if (!imgUrl) return;
    const img = await loadImage(imgUrl);
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.filter = filterStr;
    ctx.drawImage(img, 0, 0);
    canvas.toBlob((blob) => {
      if (!blob) return;
      setOutUrl(URL.createObjectURL(blob));
      toast.success("Filter applied!");
    }, "image/png");
  };

  const reset = () => {
    setFilters({ brightness: 100, contrast: 100, saturate: 100, grayscale: 0, sepia: 0, blur: 0, hueRotate: 0 });
  };

  const sliders: { key: keyof typeof filters; label: string; min: number; max: number; step: number; unit: string }[] = [
    { key: "brightness", label: "Brightness", min: 0, max: 200, step: 1, unit: "%" },
    { key: "contrast", label: "Contrast", min: 0, max: 200, step: 1, unit: "%" },
    { key: "saturate", label: "Saturation", min: 0, max: 200, step: 1, unit: "%" },
    { key: "grayscale", label: "Grayscale", min: 0, max: 100, step: 1, unit: "%" },
    { key: "sepia", label: "Sepia", min: 0, max: 100, step: 1, unit: "%" },
    { key: "blur", label: "Blur", min: 0, max: 20, step: 0.5, unit: "px" },
    { key: "hueRotate", label: "Hue Rotate", min: 0, max: 360, step: 1, unit: "°" },
  ];

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <Label className="block">
          <div className="flex items-center justify-center w-full h-32 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg cursor-pointer hover:border-emerald-500 transition">
            <div className="text-center">
              <Upload className="h-8 w-8 mx-auto text-slate-400" />
              <p className="mt-2 text-sm text-slate-500">Click to upload an image</p>
            </div>
          </div>
          <Input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
        </Label>
      </div>

      {imgUrl && (
        <>
          <div className={cardCls}>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Preview</p>
            <img src={imgUrl} alt="preview" className="w-full max-h-72 object-contain rounded" style={{ filter: filterStr }} />
          </div>

          <div className={cardCls}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">Filters</h3>
              <Button variant="ghost" size="sm" onClick={reset} className="gap-1.5">
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </Button>
            </div>
            <div className="space-y-4">
              {sliders.map((s) => (
                <div key={s.key}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600 dark:text-slate-300">{s.label}</span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">{filters[s.key]}{s.unit}</span>
                  </div>
                  <Slider
                    value={[filters[s.key]]}
                    min={s.min}
                    max={s.max}
                    step={s.step}
                    onValueChange={(v) => setFilters((f) => ({ ...f, [s.key]: v[0] }))}
                  />
                </div>
              ))}
            </div>
            <Button onClick={apply} className="mt-4 bg-emerald-600 hover:bg-emerald-700 gap-1.5">
              <Download className="h-4 w-4" /> Apply & Export
            </Button>
          </div>
        </>
      )}

      {outUrl && (
        <div className={cardCls}>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 mb-2">Result</p>
          <img src={outUrl} alt="result" className="w-full max-h-72 object-contain rounded mb-3" />
          <a href={outUrl} download="filtered.png">
            <Button className="bg-emerald-600 hover:bg-emerald-700 gap-1.5">
              <Download className="h-4 w-4" /> Download
            </Button>
          </a>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: morseCode ====================
export const MorseCode = () => {
  const [direction, setDirection] = useState<"text-to-morse" | "morse-to-text">("text-to-morse");
  const [input, setInput] = useState("HELLO WORLD");
  const audioCtxRef = useRef<AudioContext | null>(null);

  const textToMorse = (text: string): string => {
    return text
      .toUpperCase()
      .split("")
      .map((c) => {
        if (c === " ") return "/";
        return MORSE_MAP[c] || "";
      })
      .filter((m) => m)
      .join(" ");
  };

  const morseToText = (morse: string): string => {
    return morse
      .split(/\s*\/\s*|\s+/)
      .map((code) => MORSE_REVERSE[code] || "")
      .join("");
  };

  const output = direction === "text-to-morse" ? textToMorse(input) : morseToText(input);

  const playMorse = async () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") await ctx.resume();
    let t = ctx.currentTime + 0.1;
    const beep = (start: number, dur: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 600;
      osc.type = "sine";
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.3, start + 0.01);
      gain.gain.setValueAtTime(0.3, start + dur - 0.01);
      gain.gain.linearRampToValueAtTime(0, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur);
    };
    for (const c of output) {
      if (c === ".") {
        beep(t, 0.1);
        t += 0.15;
      } else if (c === "-") {
        beep(t, 0.3);
        t += 0.35;
      } else if (c === " ") {
        t += 0.2;
      } else if (c === "/") {
        t += 0.5;
      }
    }
    toast.success("Playing Morse code audio...");
  };

  const natoSpelling = input
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, "")
    .split("")
    .filter((c) => NATO_ALPHABET[c])
    .map((c) => NATO_ALPHABET[c]);

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <Tabs value={direction} onValueChange={(v) => setDirection(v as typeof direction)}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="text-to-morse">Text → Morse</TabsTrigger>
            <TabsTrigger value="morse-to-text">Morse → Text</TabsTrigger>
          </TabsList>
          <TabsContent value="text-to-morse" className="mt-3">
            <ToolField label="Input text">
              <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type text..." className="min-h-[100px]" />
            </ToolField>
          </TabsContent>
          <TabsContent value="morse-to-text" className="mt-3">
            <ToolField label="Input Morse code">
              <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder=".... . .-.. .-.. ---" className="min-h-[100px] font-mono" />
            </ToolField>
          </TabsContent>
        </Tabs>
      </div>

      <div className={cardCls}>
        <div className="flex items-center justify-between mb-2">
          <Label className="text-sm font-medium">Output</Label>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={playMorse} className="gap-1.5">
              <Volume2 className="h-4 w-4" /> Play
            </Button>
            <CopyButton text={output} label="Copy" />
          </div>
        </div>
        <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/30 p-4 font-mono text-lg text-emerald-700 dark:text-emerald-300 break-all min-h-[80px]">
          {output || <span className="text-slate-400">Output will appear here...</span>}
        </div>
      </div>

      {direction === "text-to-morse" && natoSpelling.length > 0 && (
        <div className={cardCls}>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">NATO Phonetic Alphabet</h3>
          <div className="flex flex-wrap gap-2">
            {natoSpelling.map((w, i) => (
              <span key={i} className="rounded-full bg-emerald-100 dark:bg-emerald-950/50 px-3 py-1 text-sm font-medium text-emerald-700 dark:text-emerald-300">{w}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== Tool: romanNumeral ====================
const ROMAN_REFERENCE = [
  { symbol: "I", value: "1" },
  { symbol: "V", value: "5" },
  { symbol: "X", value: "10" },
  { symbol: "L", value: "50" },
  { symbol: "C", value: "100" },
  { symbol: "D", value: "500" },
  { symbol: "M", value: "1,000" },
];

export const RomanNumeral = () => {
  const [tab, setTab] = useState<"to-roman" | "from-roman">("to-roman");
  const [num, setNum] = useState("2024");
  const [roman, setRoman] = useState("MMXXIV");
  const [copied, setCopied] = useState(false);

  const numVal = parseInt(num, 10);
  const isValidNum = !isNaN(numVal) && Number.isInteger(numVal) && numVal >= 1 && numVal <= 3999;
  const romanOut = !isNaN(numVal) ? toRoman(numVal) : "Enter a number";
  const romanVal = fromRoman(roman);
  const isValidRoman = romanVal !== null;
  const romanOutNum = isValidRoman ? romanVal : "Invalid Roman numeral";

  const activeCopyValue = tab === "to-roman" ? (isValidNum ? romanOut : "") : (isValidRoman ? String(romanVal) : "");

  const handleCopyResult = () => {
    if (!activeCopyValue) return;
    navigator.clipboard.writeText(activeCopyValue);
    setCopied(true);
    toast.success(`Copied: ${activeCopyValue}`);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabTriggerCls =
    "font-medium text-slate-600 data-[state=active]:bg-white data-[state=active]:font-semibold data-[state=active]:text-slate-900 data-[state=active]:shadow-xs dark:text-slate-400 dark:data-[state=active]:bg-slate-900 dark:data-[state=active]:text-white";

  const inputGroupCls =
    "flex h-10 w-full items-center overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xs transition-[color,box-shadow] focus-within:border-emerald-500 focus-within:ring-[3px] focus-within:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950/60 dark:focus-within:border-emerald-500";

  const inputPrefixCls =
    "flex h-full w-10 shrink-0 items-center justify-center border-r border-slate-200 bg-slate-50/80 text-slate-500 select-none dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-400";

  const renderResultCard = (label: string, value: string | number, canCopy: boolean) => (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50/70 px-4 py-3.5 dark:border-emerald-900 dark:from-emerald-950/35 dark:to-teal-950/30">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          {label}
        </p>
        <p
          className={cn(
            "mt-1 break-all font-bold tracking-tight text-slate-900 dark:text-white",
            canCopy ? "text-2xl tabular-nums" : "text-lg text-slate-600 dark:text-slate-300"
          )}
        >
          {value}
        </p>
      </div>
      {canCopy && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleCopyResult}
          className="h-8 shrink-0 gap-1.5 rounded-lg border-emerald-200 bg-white/80 text-xs font-medium text-emerald-800 shadow-xs hover:border-emerald-300 hover:bg-white dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-900/60"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied!" : "Copy Result"}
        </Button>
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      <div className={cn(cardCls, "space-y-4 p-4 sm:p-5")}>
        <Tabs
          value={tab}
          onValueChange={(v) => {
            setTab(v as typeof tab);
            setCopied(false);
          }}
        >
          <TabsList className="grid h-10 w-full grid-cols-2 rounded-lg bg-slate-100/90 p-1 dark:bg-slate-800/80">
            <TabsTrigger value="to-roman" className={tabTriggerCls}>
              Number → Roman
            </TabsTrigger>
            <TabsTrigger value="from-roman" className={tabTriggerCls}>
              Roman → Number
            </TabsTrigger>
          </TabsList>

          <TabsContent value="to-roman" className="mt-4 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label
                  htmlFor="roman-decimal-input"
                  className="text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Decimal Number
                </Label>
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600 tabular-nums dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                  Range: 1 – 3,999
                </span>
              </div>
              <div className={inputGroupCls}>
                <span className={inputPrefixCls} aria-hidden="true">
                  <Hash className="h-4 w-4" />
                </span>
                <input
                  id="roman-decimal-input"
                  type="number"
                  value={num}
                  onChange={(e) => setNum(e.target.value)}
                  placeholder="2024"
                  min={1}
                  max={3999}
                  className="h-full w-full min-w-0 bg-transparent px-3 text-sm font-medium text-slate-900 tabular-nums outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>
            </div>
            {renderResultCard("Roman Numeral", romanOut, isValidNum)}
          </TabsContent>

          <TabsContent value="from-roman" className="mt-4 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label
                  htmlFor="roman-numeral-input"
                  className="text-sm font-semibold text-slate-800 dark:text-slate-200"
                >
                  Roman Numeral
                </Label>
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                  Range: I – MMMCMXCIX
                </span>
              </div>
              <div className={inputGroupCls}>
                <span className={cn(inputPrefixCls, "text-xs font-semibold tracking-wide")} aria-hidden="true">
                  IV
                </span>
                <input
                  id="roman-numeral-input"
                  type="text"
                  value={roman}
                  onChange={(e) => setRoman(e.target.value.toUpperCase())}
                  placeholder="MMXXIV"
                  className="h-full w-full min-w-0 bg-transparent px-3 text-sm font-medium uppercase tracking-wide text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>
            </div>
            {renderResultCard("Decimal Number", romanOutNum, isValidRoman)}
          </TabsContent>
        </Tabs>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/60">
          {ROMAN_REFERENCE.map((item, idx) => (
            <div key={item.symbol} className="inline-flex items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50/80 px-2.5 py-1 text-xs font-medium text-slate-700 tabular-nums dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
                <span className="font-semibold text-slate-900 dark:text-white">{item.symbol}</span>
                <span className="mx-1 text-slate-400">=</span>
                <span>{item.value}</span>
              </span>
              {idx < ROMAN_REFERENCE.length - 1 && (
                <span className="select-none text-slate-300 dark:text-slate-600" aria-hidden="true">
                  ·
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ==================== Tool: primeChecker ====================
export const PrimeChecker = () => {
  const [num, setNum] = useState("97");
  const [limit, setLimit] = useState("50");

  const n = parseInt(num, 10);
  const valid = !isNaN(n);
  const prime = valid ? isPrime(n) : null;
  const factors = valid && !prime ? factorize(n) : [];
  const factoredStr = factors.length > 0 ? `${n} = ${factors.join(" × ")}` : "";

  // Next/prev prime
  let nextPrime: number | null = null;
  let prevPrime: number | null = null;
  if (valid && n >= 2) {
    let x = n + 1;
    while (!isPrime(x)) x++;
    nextPrime = x;
    let y = n - 1;
    while (y >= 2 && !isPrime(y)) y--;
    prevPrime = y >= 2 ? y : null;
  }

  const lim = parseInt(limit, 10);
  const primesUpTo: number[] = !isNaN(lim) && lim >= 2 && lim <= 100000 ? (() => {
    const out: number[] = [];
    for (let i = 2; i <= lim; i++) if (isPrime(i)) out.push(i);
    return out;
  })() : [];

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <ToolField label="Enter a number">
          <Input type="number" value={num} onChange={(e) => setNum(e.target.value)} placeholder="97" />
        </ToolField>
      </div>

      {valid && prime !== null && (
        <div className={cn(cardCls, prime ? "border-emerald-300 dark:border-emerald-700" : "border-amber-300 dark:border-amber-800")}>
          <div className="text-center py-3">
            <p className="text-5xl mb-2">{prime ? "✅" : "⚠️"}</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{n}</p>
            <p className={cn("text-lg font-semibold", prime ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400")}>
              {prime ? "is a prime number" : "is NOT a prime number"}
            </p>
          </div>
          {factors.length > 0 && (
            <div className="rounded-lg bg-slate-50 dark:bg-slate-950 p-3 mt-2">
              <p className="text-xs text-slate-500 mb-1">Prime factorization:</p>
              <p className="font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-300">{factoredStr}</p>
              {Array.from(new Set(factors)).length < factors.length && (
                <p className="font-mono text-xs text-slate-500 mt-1">
                  ({Array.from(new Set(factors)).map((f) => {
                    const exp = factors.filter((x) => x === f).length;
                    return exp > 1 ? `${f}^${exp}` : `${f}`;
                  }).join(" × ")})
                </p>
              )}
            </div>
          )}
          {prime && nextPrime !== null && (
            <div className="grid grid-cols-2 gap-3 mt-3">
              <div className="rounded-lg bg-slate-50 dark:bg-slate-950 p-3 text-center">
                <p className="text-xs text-slate-500">Previous prime</p>
                <p className="text-lg font-bold text-slate-800 dark:text-slate-200">{prevPrime ?? "—"}</p>
              </div>
              <div className="rounded-lg bg-slate-50 dark:bg-slate-950 p-3 text-center">
                <p className="text-xs text-slate-500">Next prime</p>
                <p className="text-lg font-bold text-slate-800 dark:text-slate-200">{nextPrime}</p>
              </div>
            </div>
          )}
        </div>
      )}

      <div className={cardCls}>
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Primes up to N</h3>
        <div className="flex gap-2 items-end mb-3">
          <NumberInput label="Limit" value={limit} onChange={setLimit} placeholder="50" min={2} max={100000} />
        </div>
        {primesUpTo.length > 0 ? (
          <>
            <p className="text-xs text-slate-500 mb-2">{primesUpTo.length} primes found</p>
            <div className="flex flex-wrap gap-1.5 max-h-60 overflow-y-auto">
              {primesUpTo.map((p) => (
                <span key={p} className="rounded bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 font-mono text-xs text-emerald-700 dark:text-emerald-300">{p}</span>
              ))}
            </div>
          </>
        ) : (
          <p className="text-sm text-slate-400">Enter a limit between 2 and 100,000.</p>
        )}
      </div>
    </div>
  );
};

// ==================== Tool: fibonacci ====================
export const Fibonacci = () => {
  const [count, setCount] = useState("10");
  const [nth, setNth] = useState("10");

  const c = Math.min(Math.max(parseInt(count, 10) || 0, 1), 100);
  const sequence: bigint[] = [];
  let a = BigInt(0), b = BigInt(1);
  for (let i = 0; i < c; i++) {
    sequence.push(a);
    [a, b] = [b, a + b];
  }

  const nthVal = parseInt(nth, 10);
  let nthFib: bigint | null = null;
  if (!isNaN(nthVal) && nthVal >= 0 && nthVal <= 1000) {
    let x = BigInt(0), y = BigInt(1);
    for (let i = 0; i < nthVal; i++) {
      [x, y] = [y, x + y];
    }
    nthFib = x;
  }

  // Golden ratio approximation: F(n+1)/F(n)
  const golden = sequence.length >= 2 ? Number(sequence[sequence.length - 1]) / Number(sequence[sequence.length - 2]) : null;

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <NumberInput label="Count of sequence (1-100)" value={count} onChange={setCount} placeholder="10" min={1} max={100} />
      </div>

      {sequence.length > 0 && (
        <div className={cardCls}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Fibonacci Sequence</h3>
            <CopyButton text={sequence.map(String).join(", ")} label="Copy" />
          </div>
          <div className="flex flex-wrap gap-1.5 max-h-60 overflow-y-auto">
            {sequence.map((n, i) => (
              <span key={i} className="rounded bg-emerald-50 dark:bg-emerald-950/30 px-2 py-1 font-mono text-xs text-emerald-700 dark:text-emerald-300">
                <span className="text-slate-400 mr-1">F{i}</span>{n.toString()}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className={cardCls}>
        <NumberInput label="Find nth Fibonacci number (0-1000)" value={nth} onChange={setNth} placeholder="10" min={0} max={1000} />
        {nthFib !== null && (
          <div className="mt-3">
            <ToolResult label={`F(${nthVal})`} value={nthFib.toString()} hint={`${nthFib.toString().length} digits`} />
          </div>
        )}
      </div>

      {golden !== null && isFinite(golden) && (
        <div className={cardCls}>
          <ToolResult
            label="Golden Ratio (φ) Approximation"
            value={golden.toFixed(15)}
            hint={`Computed from F(${c - 1}) / F(${c - 2}). True φ ≈ 1.618033988749895`}
          />
        </div>
      )}
    </div>
  );
};

// ==================== Tool: aspectRatio ====================
export const AspectRatio = () => {
  const [w1, setW1] = useState("1920");
  const [h1, setH1] = useState("1080");
  const [ratio, setRatio] = useState("16:9");
  const [targetW, setTargetW] = useState("1280");

  const wNum = parseInt(w1, 10);
  const hNum = parseInt(h1, 10);
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  const g = !isNaN(wNum) && !isNaN(hNum) && wNum > 0 && hNum > 0 ? gcd(wNum, hNum) : 0;
  const ratioStr = g > 0 ? `${wNum / g}:${hNum / g}` : "—";
  const decimal = g > 0 ? (wNum / hNum).toFixed(4) : "—";

  // From ratio + targetW, compute targetH
  const ratioParts = ratio.split(":").map((s) => parseInt(s.trim(), 10));
  let computedH: string = "—";
  if (ratioParts.length === 2 && ratioParts[1] > 0) {
    const tw = parseInt(targetW, 10);
    if (!isNaN(tw) && tw > 0) {
      computedH = String(Math.round((tw / ratioParts[0]) * ratioParts[1]));
    }
  }

  const commonRatios = [
    { r: "16:9", label: "16:9 (Widescreen)", uses: "YouTube, HD TV" },
    { r: "4:3", label: "4:3 (Standard)", uses: "Old TV, Monitors" },
    { r: "21:9", label: "21:9 (Ultrawide)", uses: "Cinematic" },
    { r: "1:1", label: "1:1 (Square)", uses: "Instagram posts" },
    { r: "9:16", label: "9:16 (Vertical)", uses: "Stories, TikTok" },
    { r: "3:2", label: "3:2 (Photo)", uses: "DSLR cameras" },
    { r: "2:1", label: "2:1 (Univisium)", uses: "Modern films" },
  ];

  const commonRes = [
    { res: "3840 × 2160", label: "4K UHD" },
    { res: "1920 × 1080", label: "Full HD" },
    { res: "1280 × 720", label: "HD" },
    { res: "2560 × 1440", label: "QHD" },
    { res: "5120 × 2880", label: "5K" },
    { res: "7680 × 4320", label: "8K UHD" },
  ];

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Calculate Ratio from Dimensions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <NumberInput label="Width (px)" value={w1} onChange={setW1} placeholder="1920" />
          <NumberInput label="Height (px)" value={h1} onChange={setH1} placeholder="1080" />
        </div>
        {g > 0 && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <ToolResult label="Aspect Ratio" value={ratioStr} />
            <ToolResult label="Decimal" value={decimal} />
          </div>
        )}
      </div>

      <div className={cardCls}>
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Calculate Missing Dimension</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <ToolField label="Aspect Ratio (W:H)">
            <Input value={ratio} onChange={(e) => setRatio(e.target.value)} placeholder="16:9" />
          </ToolField>
          <NumberInput label="Width (px)" value={targetW} onChange={setTargetW} placeholder="1280" />
          <ToolField label="Computed Height">
            <div className="flex items-center h-9 px-3 rounded-md border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 dark:border-emerald-800">
              <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-300">{computedH}</span>
            </div>
          </ToolField>
        </div>
      </div>

      <div className={cardCls}>
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Common Aspect Ratios</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {commonRatios.map((r) => (
            <button
              key={r.r}
              onClick={() => setRatio(r.r)}
              className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-700 p-3 hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition text-left"
            >
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">{r.label}</p>
                <p className="text-xs text-slate-500">{r.uses}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className={cardCls}>
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Common Resolutions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {commonRes.map((r) => (
            <div key={r.res} className="rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-center">
              <p className="font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-300">{r.res}</p>
              <p className="text-xs text-slate-500">{r.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ==================== Tool: zodiacFinder ====================
export const ZodiacFinder = () => {
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);

  const d = new Date(date);
  const valid = !isNaN(d.getTime());
  const month = valid ? d.getMonth() + 1 : 0;
  const day = valid ? d.getDate() : 0;
  const year = valid ? d.getFullYear() : 0;

  const zodiac = valid ? getZodiac(month, day) : null;
  const chinese = valid ? getChineseZodiac(year) : null;

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <ToolField label="Birth Date">
          <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </ToolField>
      </div>

      {zodiac && chinese && (
        <>
          <div className="rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-6 dark:border-emerald-900 dark:from-emerald-950/40 dark:to-teal-950/40">
            <div className="flex items-center gap-4">
              <div className="text-6xl">{zodiac.symbol}</div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">Western Zodiac</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{zodiac.name}</p>
                <Badge variant="secondary" className="mt-1">{zodiac.element} element</Badge>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Traits</p>
                <div className="flex flex-wrap gap-1.5">
                  {zodiac.traits.map((t) => (
                    <span key={t} className="rounded-full bg-white dark:bg-slate-800 px-2 py-0.5 text-xs text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">{t}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Compatible With</p>
                <div className="flex flex-wrap gap-1.5">
                  {zodiac.compatible.map((t) => (
                    <span key={t} className="rounded-full bg-emerald-100 dark:bg-emerald-950/50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-violet-200 bg-gradient-to-br from-violet-50 to-purple-50 p-6 dark:border-violet-900 dark:from-violet-950/40 dark:to-purple-950/40">
            <div className="flex items-center gap-4">
              <div className="text-6xl">{chinese.emblem}</div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-400">Chinese Zodiac</p>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{chinese.name}</p>
                <p className="text-sm text-slate-500">Year of the {chinese.name} ({year})</p>
              </div>
            </div>
          </div>
        </>
      )}

      {!valid && (
        <InfoBanner type="info">Enter your birth date to discover your zodiac signs.</InfoBanner>
      )}
    </div>
  );
};

// ==================== Tool: loveCalculator ====================
export const LoveCalculator = () => {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [result, setResult] = useState<{ pct: number; msg: string } | null>(null);
  const [animating, setAnimating] = useState(false);

  const messages = (pct: number): string => {
    if (pct >= 90) return "Soulmates! A match written in the stars! 💞";
    if (pct >= 75) return "Strong connection! Love is in the air! 💕";
    if (pct >= 60) return "A great match with lots of potential! 💗";
    if (pct >= 45) return "There's a spark worth exploring! 💖";
    if (pct >= 30) return "Friendship may blossom into more. 💛";
    if (pct >= 15) return "It's complicated, but anything's possible. 💔";
    return "Better luck elsewhere... but opposites attract! 🤍";
  };

  const calc = () => {
    if (!name1.trim() || !name2.trim()) {
      toast.error("Please enter both names.");
      return;
    }
    const a = name1.toLowerCase().trim();
    const b = name2.toLowerCase().trim();
    // Deterministic hash
    const combined = a < b ? a + "+" + b : b + "+" + a;
    let h = 5381;
    for (let i = 0; i < combined.length; i++) {
      h = ((h << 5) + h + combined.charCodeAt(i)) >>> 0;
    }
    const pct = h % 101;
    setAnimating(true);
    setResult(null);
    setTimeout(() => {
      setResult({ pct, msg: messages(pct) });
      setAnimating(false);
      toast.success("Love calculated! 💘");
    }, 800);
  };

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ToolField label="Your Name">
            <Input value={name1} onChange={(e) => setName1(e.target.value)} placeholder="Romeo" />
          </ToolField>
          <ToolField label="Partner's Name">
            <Input value={name2} onChange={(e) => setName2(e.target.value)} placeholder="Juliet" />
          </ToolField>
        </div>
        <Button onClick={calc} className="mt-4 bg-rose-500 hover:bg-rose-600 gap-1.5">
          <Heart className="h-4 w-4" /> Calculate Love
        </Button>
      </div>

      {(result || animating) && (
        <div className="rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 p-8 text-center dark:border-rose-900 dark:from-rose-950/40 dark:via-pink-950/40 dark:to-purple-950/40">
          {animating ? (
            <div className="animate-pulse">
              <Heart className="h-16 w-16 mx-auto text-rose-500 fill-rose-500 animate-bounce" />
              <p className="mt-4 text-slate-500">Calculating...</p>
            </div>
          ) : result ? (
            <>
              <Heart className="h-12 w-12 mx-auto text-rose-500 fill-rose-500" />
              <p className="mt-4 text-6xl font-bold text-rose-600 dark:text-rose-400">{result.pct}%</p>
              <p className="mt-2 text-lg font-medium text-slate-700 dark:text-slate-200">{result.msg}</p>
              <p className="mt-3 text-sm text-slate-500">{name1} ❤ {name2}</p>
            </>
          ) : null}
        </div>
      )}

      <InfoBanner type="info">
        Just for fun! This calculator uses a deterministic hash of your names — the same names always give the same result.
      </InfoBanner>
    </div>
  );
};

function NumberCard({ label, num, hint }: { label: string; num: number | null; hint: string }) {
  return (
  <div className="rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-4 dark:border-emerald-900 dark:from-emerald-950/30 dark:to-teal-950/30">
    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">{label}</p>
    {num !== null ? (
      <>
        <p className="mt-1 text-4xl font-bold text-slate-900 dark:text-white">{num}</p>
        <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">{hint}</p>
        <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{NUMEROLOGY_MEANINGS[num] || ""}</p>
      </>
    ) : (
      <p className="mt-1 text-slate-400">—</p>
    )}
  </div>
  );
}

// ==================== Tool: numerology ====================
export const Numerology = () => {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");

  const lifePath = date ? lifePathNum(date) : null;
  const expression = name ? expressionNum(name) : null;
  const soulUrge = name ? soulUrgeNum(name) : null;

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ToolField label="Full Name">
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="John Smith" />
          </ToolField>
          <ToolField label="Birth Date">
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </ToolField>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <NumberCard
          label="Life Path Number"
          num={lifePath}
          hint="From your birth date — your life's journey and purpose."
        />
        <NumberCard
          label="Expression Number"
          num={expression}
          hint="From your name — your talents and abilities."
        />
        <NumberCard
          label="Soul Urge Number"
          num={soulUrge}
          hint="From vowels in your name — your inner motivation."
        />
      </div>

      <InfoBanner type="info">
        Numerology reduces numbers to single digits (1-9), except for master numbers 11, 22, and 33 which carry special significance.
      </InfoBanner>
    </div>
  );
};
