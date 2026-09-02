// Tool recommendation engine based on user behavior
import { fullToolList, getToolById, type Tool } from "./tools-data";

export interface Recommendation {
  tool: Tool;
  reason: string;
  score: number;
}

/**
 * Generate tool recommendations based on user's recent and favorite tools.
 * Scoring factors:
 * - Same category as recent/favorite tools (high weight)
 * - Same category as favorites (highest weight)
 * - Popular tools (medium weight)
 * - Implemented tools (small bonus)
 * - Exclude already-used/favorited tools
 */
export function getRecommendations(
  recentToolIds: string[],
  favoriteToolIds: string[],
  limit = 6
): Recommendation[] {
  const usedIds = new Set([...recentToolIds, ...favoriteToolIds]);

  // Build category affinity scores
  const categoryScores = new Map<string, number>();

  // Favorites weigh more (user explicitly liked these)
  favoriteToolIds.forEach((id) => {
    const tool = getToolById(id);
    if (tool) {
      categoryScores.set(
        tool.categoryId,
        (categoryScores.get(tool.categoryId) || 0) + 3
      );
    }
  });

  // Recent tools indicate current interest
  recentToolIds.forEach((id) => {
    const tool = getToolById(id);
    if (tool) {
      categoryScores.set(
        tool.categoryId,
        (categoryScores.get(tool.categoryId) || 0) + 2
      );
    }
  });

  // If no history, return popular implemented tools
  if (categoryScores.size === 0) {
    return fullToolList
      .filter((t) => t.popular && t.implemented && !usedIds.has(t.id))
      .slice(0, limit)
      .map((tool) => ({
        tool,
        reason: "Popular right now",
        score: 50,
      }));
  }

  // Score all unused tools
  const recommendations: Recommendation[] = fullToolList
    .filter((t) => !usedIds.has(t.id) && t.implemented)
    .map((tool) => {
      let score = categoryScores.get(tool.categoryId) || 0;
      let reason = "Recommended for you";

      if (score > 0) {
        // Same category as user's history
        const favInCategory = favoriteToolIds.some((fid) => {
          const ft = getToolById(fid);
          return ft?.categoryId === tool.categoryId;
        });
        if (favInCategory) {
          reason = "Based on your favorites";
          score += 10;
        } else {
          reason = "Because you recently used similar tools";
          score += 5;
        }
      }

      // Popular bonus
      if (tool.popular) {
        score += 3;
        if (reason === "Recommended for you") reason = "Trending tool";
      }

      // High rating bonus
      if (tool.rating >= 4.5) score += 2;

      return { tool, reason, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  // If not enough recommendations, fill with popular tools
  if (recommendations.length < limit) {
    const fillCount = limit - recommendations.length;
    const existingIds = new Set(recommendations.map((r) => r.tool.id));
    const fillers = fullToolList
      .filter((t) => t.popular && t.implemented && !usedIds.has(t.id) && !existingIds.has(t.id))
      .slice(0, fillCount)
      .map((tool) => ({
        tool,
        reason: "Popular right now",
        score: 1,
      }));
    recommendations.push(...fillers);
  }

  return recommendations;
}
