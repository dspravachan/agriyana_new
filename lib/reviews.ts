export interface Review {
  id: string;
  farmSlug: string;
  farmName: string;
  visitorName: string;
  email: string; // Private — never exposed in public UI
  rating: number; // 1 to 5
  comment: string;
  visitDate?: string;
  photoUrl?: string;
  consent: boolean;
  status: "pending" | "approved" | "rejected";
  featured?: boolean;
  createdAt: string;
}

// Initial approved reviews list (Empty until real visitors submit and are approved)
const INITIAL_APPROVED_REVIEWS: Review[] = [];

const STORAGE_KEY = "agriyana_reviews_v1";

export function getStoredReviews(): Review[] {
  if (typeof window === "undefined") return INITIAL_APPROVED_REVIEWS;
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return INITIAL_APPROVED_REVIEWS;
    const parsed = JSON.parse(data) as Review[];
    return Array.isArray(parsed) ? parsed : INITIAL_APPROVED_REVIEWS;
  } catch {
    return INITIAL_APPROVED_REVIEWS;
  }
}

export function getApprovedReviews(farmSlug?: string): Review[] {
  const all = getStoredReviews();
  const approved = all.filter((r) => r.status === "approved");
  if (farmSlug) {
    return approved.filter((r) => r.farmSlug === farmSlug);
  }
  return approved;
}

export function getFeaturedApprovedReviews(): Review[] {
  const approved = getApprovedReviews();
  const featured = approved.filter((r) => r.featured);
  return featured.length > 0 ? featured : approved.slice(0, 4);
}

export function submitReview(
  newReview: Omit<Review, "id" | "status" | "createdAt">
): Review {
  const review: Review = {
    ...newReview,
    id: `rev-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
    status: "pending", // ALWAYS pending moderation — never automatically public
    createdAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    try {
      const current = getStoredReviews();
      const updated = [review, ...current];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error("Failed to save review:", e);
    }
  }

  return review;
}
