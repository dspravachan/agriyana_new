"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service if needed
    console.error("Application Runtime Error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#fefcf7] flex items-center justify-center p-6 text-center pt-24">
      <div className="max-w-md mx-auto space-y-6">
        <div className="w-20 h-20 rounded-full bg-[#fdf5eb] border border-[#f0bc60] text-[#d4820a] flex items-center justify-center mx-auto">
          <RefreshCw className="w-10 h-10" />
        </div>

        <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#fdf5eb] text-[#d4820a] border border-[#f0bc60] inline-block">
          Something went wrong
        </span>

        <h1 className="font-serif text-3xl font-bold text-[#122214]">
          Unable to Load Page
        </h1>

        <p className="text-[#5c685d] text-sm leading-relaxed">
          An unexpected error occurred while processing your request. Please try refreshing or return to the home page.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => reset()}
            className="btn btn-primary text-xs font-bold uppercase tracking-wider py-3.5 px-6 flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="btn btn-outline text-xs font-bold uppercase tracking-wider py-3.5 px-6 flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
