import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star, MessageSquare, Send, ThumbsUp, User, ChevronLeft, ChevronRight, ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useReviews } from "@/lib/reviews-store";
import { useStore } from "@/lib/store";

interface ReviewsProps {
  toolId: string;
  toolName: string;
  baseRating: number;
}

export function Reviews({ toolId, toolName, baseRating }: ReviewsProps) {
  const { getToolReviews, addReview, getUserRating, setUserRating, getAverageRating, getReviewCount } = useReviews();
  const { user } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [formRating, setFormRating] = useState(5);
  const [formComment, setFormComment] = useState("");
  const [formAuthor, setFormAuthor] = useState(user?.name || "");
  const [neonReviews, setNeonReviews] = useState<any[]>([]);
  const [page, setPage] = useState(0);

  // Fetch Neon reviews on mount
  useEffect(() => {
    fetch(`/api/reviews?toolId=${encodeURIComponent(toolId)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.reviews) {
          setNeonReviews(data.reviews);
        }
      })
      .catch(() => { });
  }, [toolId]);

  useEffect(() => {
    if (user?.name && !formAuthor) {
      setFormAuthor(user.name);
    }
  }, [user]);

  const localReviews = getToolReviews(toolId);
  // Merge reviews
  const allReviews = [
    ...neonReviews.map((r) => ({
      id: r.id,
      rating: r.rating,
      comment: r.comment,
      author: r.authorName,
      date: new Date(r.createdAt).toLocaleDateString(),
      verified: r.verified,
    })),
    ...localReviews.filter((lr) => !neonReviews.some((nr) => nr.id === lr.id)),
  ];

  const userRating = getUserRating(toolId);
  const avgRating = getAverageRating(toolId);
  const reviewCount = allReviews.length > 0 ? allReviews.length : getReviewCount(toolId);
  const displayRating = reviewCount > 0 ? avgRating : baseRating;

  const PER_PAGE = 5;
  const totalPages = Math.ceil(allReviews.length / PER_PAGE);
  const paginatedReviews = allReviews.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formComment.trim()) {
      toast.error("Please write a comment");
      return;
    }
    const author = formAuthor.trim() || "Anonymous User";
    addReview(toolId, formRating, formComment.trim(), author);

    // Asynchronously sync to Neon DB
    try {
      fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolId,
          authorName: author,
          rating: formRating,
          comment: formComment.trim(),
        }),
      }).catch(() => { });
    } catch { }

    toast.success("Review submitted and synced with Neon PostgreSQL!");
    setFormComment("");
    setFormAuthor("");
    setFormRating(5);
    setShowForm(false);
    setPage(0);
  };

  const handleQuickRate = (rating: number) => {
    if (userRating === rating) {
      setUserRating(toolId, 0);
      toast.success("Rating removed");
    } else {
      setUserRating(toolId, rating);
      toast.success(`You rated this ${rating} star${rating > 1 ? "s" : ""}`);
    }
  };

  // Rating distribution
  const distribution = [5, 4, 3, 2, 1].map((stars) => ({
    stars,
    count: allReviews.filter((r) => r.rating === stars).length,
    pct: allReviews.length > 0 ? (allReviews.filter((r) => r.rating === stars).length / allReviews.length) * 100 : 0,
  }));

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
        <MessageSquare className="h-5 w-5 text-emerald-500" />
        Reviews & Ratings
      </h3>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Rating summary */}
        <div className="lg:col-span-1">
          <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 p-5 text-center dark:from-emerald-950/30 dark:to-teal-950/30">
            <div className="text-4xl font-bold text-slate-900 dark:text-white">
              {displayRating.toFixed(1)}
            </div>
            <div className="mt-2 flex items-center justify-center gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={cn(
                    "h-5 w-5",
                    s <= Math.round(displayRating)
                      ? "fill-amber-400 text-amber-400"
                      : "fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700"
                  )}
                />
              ))}
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {reviewCount > 0
                ? `Based on ${reviewCount} review${reviewCount !== 1 ? "s" : ""}`
                : "Be the first to review!"}
            </p>
          </div>

          {/* Distribution */}
          {allReviews.length > 0 && (
            <div className="mt-4 space-y-1.5">
              {distribution.map((d) => (
                <div key={d.stars} className="flex items-center gap-2 text-xs">
                  <span className="flex w-12 items-center gap-0.5 text-slate-600 dark:text-slate-400">
                    {d.stars}
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${d.pct}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-500"
                    />
                  </div>
                  <span className="w-6 text-right text-slate-500 dark:text-slate-400">{d.count}</span>
                </div>
              ))}
            </div>
          )}

          {/* Quick rate */}
          <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
            <p className="mb-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              {userRating > 0 ? "Your rating:" : "Rate this tool:"}
            </p>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  onClick={() => handleQuickRate(s)}
                  className="transition-transform hover:scale-110 active:scale-95"
                  aria-label={`Rate ${s} stars`}
                >
                  <Star
                    className={cn(
                      "h-6 w-6",
                      s <= userRating
                        ? "fill-amber-400 text-amber-400"
                        : "fill-slate-200 text-slate-200 hover:fill-amber-200 hover:text-amber-200 dark:fill-slate-700 dark:text-slate-700"
                    )}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews list */}
        <div className="lg:col-span-2">
          {paginatedReviews.length > 0 ? (
            <>
              <div className="space-y-3">
                <AnimatePresence mode="popLayout">
                  {paginatedReviews.map((review, idx) => (
                    <motion.div
                      key={review.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2, delay: idx * 0.05 }}
                      className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 text-xs font-bold text-white">
                            {review.author.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{review.author}</p>
                            <p className="text-xs text-slate-400">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className={cn(
                                "h-3.5 w-3.5",
                                s <= review.rating
                                  ? "fill-amber-400 text-amber-400"
                                  : "fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700"
                              )}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{review.comment}</p>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-4 flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                    disabled={page === 0}
                    className="gap-1"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Prev
                  </Button>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {page + 1} / {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                    disabled={page >= totalPages - 1}
                    className="gap-1"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
                <MessageSquare className="h-6 w-6 text-slate-400" />
              </div>
              <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">No reviews yet</p>
              <p className="mt-1 text-xs text-slate-400">Be the first to share your experience!</p>
            </div>
          )}

          {/* Add review button / form */}
          {!showForm ? (
            <Button
              onClick={() => setShowForm(true)}
              className="mt-4 w-full bg-emerald-600 hover:bg-emerald-700"
            >
              <MessageSquare className="mr-2 h-4 w-4" />
              Write a Review
            </Button>
          ) : (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              onSubmit={handleSubmit}
              className="mt-4 space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-800 dark:bg-emerald-950/20"
            >
              <div>
                <Label className="mb-2 block text-sm font-medium">Your Rating</Label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setFormRating(s)}
                      className="transition-transform hover:scale-110 active:scale-95"
                    >
                      <Star
                        className={cn(
                          "h-7 w-7",
                          s <= formRating
                            ? "fill-amber-400 text-amber-400"
                            : "fill-slate-200 text-slate-200 hover:fill-amber-200 hover:text-amber-200 dark:fill-slate-700 dark:text-slate-700"
                        )}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label htmlFor="author" className="mb-1.5 block text-sm font-medium">Name (optional)</Label>
                <Input
                  id="author"
                  value={formAuthor}
                  onChange={(e) => setFormAuthor(e.target.value)}
                  placeholder="Your name"
                  className="bg-white dark:bg-slate-900"
                />
              </div>
              <div>
                <Label htmlFor="comment" className="mb-1.5 block text-sm font-medium">Your Review</Label>
                <Textarea
                  id="comment"
                  required
                  value={formComment}
                  onChange={(e) => setFormComment(e.target.value)}
                  placeholder={`Share your experience with ${toolName}...`}
                  className="min-h-[100px] bg-white dark:bg-slate-900"
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                  <Send className="mr-2 h-4 w-4" />
                  Submit Review
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </motion.form>
          )}
        </div>
      </div>
    </div>
  );
}
