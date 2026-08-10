"use client";

import { useState } from "react";
import { Star, CheckCircle2, AlertCircle, Upload, Send } from "lucide-react";
import { submitReview } from "@/lib/reviews";

interface ReviewFormProps {
  farmSlug: string;
  farmName: string;
}

export default function ReviewForm({ farmSlug, farmName }: ReviewFormProps) {
  const [visitorName, setVisitorName] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [consent, setConsent] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!visitorName.trim()) {
      setErrorMessage("Please enter your name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }
    if (!comment.trim() || comment.trim().length < 10) {
      setErrorMessage("Please write a review (minimum 10 characters).");
      return;
    }
    if (!consent) {
      setErrorMessage("Please check the box to agree to publish your review.");
      return;
    }

    setIsSubmitting(true);

    try {
      submitReview({
        farmSlug,
        farmName,
        visitorName: visitorName.trim(),
        email: email.trim(),
        rating,
        comment: comment.trim(),
        visitDate,
        photoUrl,
        consent,
      });

      setIsSubmitting(false);
      setIsSuccess(true);

      // Reset form
      setVisitorName("");
      setEmail("");
      setRating(5);
      setComment("");
      setVisitDate("");
      setPhotoUrl("");
      setConsent(false);
    } catch (err) {
      setIsSubmitting(false);
      setErrorMessage("Something went wrong while submitting. Please try again.");
    }
  };

  return (
    <section className="mt-16 pt-12 border-t border-[#f0e8d8]" id="review-form">
      <div className="max-w-2xl mx-auto bg-white p-8 sm:p-10 rounded-3xl border border-[#e2d5bc] shadow-lg">
        <div className="text-center mb-8">
          <span className="px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#edf7ef] text-[#2d6138] mb-3 inline-block">
            Share Your Experience
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0d1f0e]">
            Visited {farmName}?
          </h3>
          <p className="text-xs text-[#5c685d] mt-2">
            Tell us about your visit. Your review will be reviewed by our team before being published.
          </p>
        </div>

        {isSuccess ? (
          <div className="p-8 rounded-2xl bg-[#edf7ef] border border-[#9dcea8] text-center space-y-4 animate-in fade-in duration-300">
            <div className="w-14 h-14 rounded-full bg-[#2d6138] text-white flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="font-serif text-xl font-bold text-[#0d1f0e]">
              Thank You for Your Review!
            </h4>
            <p className="text-xs text-[#4b5563] leading-relaxed max-w-md mx-auto">
              Your experience has been submitted successfully. Our team will review and approve your submission shortly.
            </p>
            <button
              onClick={() => setIsSuccess(false)}
              className="px-5 py-2.5 rounded-xl bg-[#2d6138] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1b3d1e] transition-colors"
            >
              Submit Another Review
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Rating Stars */}
            <div>
              <label className="block text-xs font-bold text-[#0d1f0e] uppercase tracking-wider mb-2 text-center">
                Your Rating <span className="text-red-500">*</span>
              </label>
              <div className="flex justify-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 focus:outline-none transition-transform hover:scale-110"
                    aria-label={`Rate ${star} stars out of 5`}
                  >
                    <Star
                      className={`w-8 h-8 ${
                        (hoverRating || rating) >= star
                          ? "fill-[#d4820a] text-[#d4820a]"
                          : "text-stone-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-[#0d1f0e] uppercase tracking-wider mb-1.5">
                  Your Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#dcd2be] text-xs focus:ring-2 focus:ring-[#2d6138] focus:outline-none"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-bold text-[#0d1f0e] uppercase tracking-wider mb-1.5">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="ramesh@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#dcd2be] text-xs focus:ring-2 focus:ring-[#2d6138] focus:outline-none"
                />
                <span className="text-[10px] text-stone-500 mt-1 block">
                  Your email will stay strictly private and never be displayed publicly.
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Visit Date */}
              <div>
                <label className="block text-xs font-bold text-[#0d1f0e] uppercase tracking-wider mb-1.5">
                  Date of Visit (Optional)
                </label>
                <input
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#dcd2be] text-xs focus:ring-2 focus:ring-[#2d6138] focus:outline-none"
                />
              </div>

              {/* Optional Photo URL */}
              <div>
                <label className="block text-xs font-bold text-[#0d1f0e] uppercase tracking-wider mb-1.5">
                  Photo URL (Optional)
                </label>
                <div className="relative">
                  <input
                    type="url"
                    placeholder="https://..."
                    value={photoUrl}
                    onChange={(e) => setPhotoUrl(e.target.value)}
                    className="w-full p-3 pr-9 rounded-xl border border-[#dcd2be] text-xs focus:ring-2 focus:ring-[#2d6138] focus:outline-none"
                  />
                  <Upload className="w-4 h-4 text-stone-400 absolute right-3 top-3" />
                </div>
              </div>
            </div>

            {/* Review Text */}
            <div>
              <label className="block text-xs font-bold text-[#0d1f0e] uppercase tracking-wider mb-1.5">
                Your Review <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={4}
                required
                maxLength={1000}
                placeholder={`Describe your experience at ${farmName}...`}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full p-3 rounded-xl border border-[#dcd2be] text-xs focus:ring-2 focus:ring-[#2d6138] focus:outline-none"
              />
              <div className="flex justify-end text-[10px] text-stone-400 mt-1">
                {comment.length} / 1000 characters
              </div>
            </div>

            {/* Consent Checkbox */}
            <div className="flex items-start gap-2.5 pt-1">
              <input
                type="checkbox"
                id="consent-check"
                required
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 rounded text-[#2d6138] focus:ring-[#2d6138]"
              />
              <label htmlFor="consent-check" className="text-xs text-[#4b5563] cursor-pointer">
                I agree that Agriyana Tourism Private Limited may publish my review and name on the website after moderation.
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn btn-primary text-xs font-bold uppercase tracking-wider py-3.5 justify-center gap-2 shadow-md"
              >
                {isSubmitting ? (
                  <span>Submitting Review...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Review for Approval</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
