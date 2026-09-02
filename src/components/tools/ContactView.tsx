"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft, Mail, MessageSquare, Send, MapPin, Phone,
  Twitter, Facebook, Linkedin, Github, CheckCircle2, Clock,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "support@toolsgrove.com",
    href: "mailto:support@toolsgrove.com",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: MessageSquare,
    label: "Live Chat",
    value: "Available 9am-6pm EST",
    color: "from-sky-500 to-blue-500",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: MapPin,
    label: "Office",
    value: "123 Tech Street, San Francisco, CA",
    color: "from-amber-500 to-orange-500",
  },
];

const socialLinks = [
  { icon: Twitter, label: "Twitter", color: "hover:bg-sky-500" },
  { icon: Facebook, label: "Facebook", color: "hover:bg-blue-600" },
  { icon: Linkedin, label: "LinkedIn", color: "hover:bg-blue-700" },
  { icon: Github, label: "GitHub", color: "hover:bg-slate-800" },
];

const faqs = [
  {
    q: "How do I request a new tool?",
    a: "Use this contact form and select 'Tool Request' as the subject. We review all requests and implement the most popular ones.",
  },
  {
    q: "Are the tools really free?",
    a: "Yes! All 1000+ tools are 100% free with no signup required. We're committed to keeping them free forever.",
  },
  {
    q: "Can I use ToolsGrove for commercial projects?",
    a: "Absolutely. All tools can be used for personal and commercial projects without any restrictions.",
  },
  {
    q: "Do you offer an API?",
    a: "We're working on a developer API. Subscribe to our newsletter to be notified when it launches.",
  },
];

export function ContactView() {
  const { goHome } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }
    try {
      setIsSubmitting(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Message saved to Neon PostgreSQL DB! We'll get back to you soon.");
        setSubmitted(true);
        setForm({ name: "", email: "", subject: "General Inquiry", message: "" });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        toast.error(data.error || "Failed to send message");
      }
    } catch {
      toast.error("Failed to send message to database");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[60vh] bg-gradient-to-b from-emerald-50/30 to-white dark:from-emerald-950/10 dark:to-slate-950">
      {/* Header */}
      <div className="relative overflow-hidden border-b border-slate-200 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="relative mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 xl:px-12">
          <button
            onClick={goHome}
            className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-xl">
              <Mail className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Get in Touch
              </h1>
              <p className="mt-1 text-slate-600 dark:text-slate-400">
                Have a question, suggestion, or feedback? We&apos;d love to hear from you.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1720px] px-4 py-8 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Contact form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-8"
            >
              <h2 className="mb-1 text-xl font-bold text-slate-900 dark:text-white">Send us a message</h2>
              <p className="mb-6 text-sm text-slate-600 dark:text-slate-400">
                Fill out the form below and we&apos;ll respond within 24 hours.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 py-12 text-center dark:border-emerald-900 dark:bg-emerald-950/30"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/50">
                    <CheckCircle2 className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">Message Sent!</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    Thanks for reaching out. We&apos;ll get back to you soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Name <span className="text-rose-500">*</span>
                      </Label>
                      <Input
                        id="name"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="bg-white dark:bg-slate-950"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Email <span className="text-rose-500">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        className="bg-white dark:bg-slate-950"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="subject" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Subject
                    </Label>
                    <select
                      id="subject"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition-colors focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                    >
                      <option>General Inquiry</option>
                      <option>Tool Request</option>
                      <option>Bug Report</option>
                      <option>Feature Suggestion</option>
                      <option>Partnership</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Message <span className="text-rose-500">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us how we can help..."
                      className="min-h-[150px] bg-white dark:bg-slate-950"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40 sm:w-auto"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              )}
            </motion.div>
          </div>

          {/* Contact info sidebar */}
          <div className="space-y-6">
            {/* Contact methods */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="mb-4 font-bold text-slate-900 dark:text-white">Contact Methods</h3>
              <div className="space-y-3">
                {contactMethods.map((method) => {
                  const content = (
                    <div className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <div className={cn("flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-sm", method.color)}>
                        <method.icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-slate-500 dark:text-slate-400">{method.label}</p>
                        <p className="truncate text-sm font-medium text-slate-900 dark:text-white">{method.value}</p>
                      </div>
                    </div>
                  );
                  return method.href ? (
                    <a key={method.label} href={method.href} className="block">{content}</a>
                  ) : (
                    <div key={method.label}>{content}</div>
                  );
                })}
              </div>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="mb-4 font-bold text-slate-900 dark:text-white">Follow Us</h3>
              <div className="grid grid-cols-4 gap-2">
                {socialLinks.map((social) => (
                  <button
                    key={social.label}
                    onClick={() => toast.info(`Follow us on ${social.label}!`)}
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-all hover:border-transparent hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400",
                      social.color
                    )}
                    aria-label={social.label}
                  >
                    <social.icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Response time */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 p-5 text-white shadow-lg"
            >
              <div className="mb-2 flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <h3 className="font-bold">Response Time</h3>
              </div>
              <p className="text-sm text-emerald-50">
                We typically respond within 24 hours during business days. For urgent issues, use live chat.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Mini FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10"
        >
          <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">Quick Answers</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <h3 className="mb-1.5 text-sm font-bold text-slate-900 dark:text-white">{faq.q}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
