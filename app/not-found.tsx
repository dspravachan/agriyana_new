import Link from "next/link";
import { ArrowLeft, Home, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#fefcf7] flex items-center justify-center p-6 text-center pt-24">
      <div className="max-w-md mx-auto space-y-6">
        <div className="w-20 h-20 rounded-full bg-[#edf7ef] border border-[#9dcea8] text-[#2d6138] flex items-center justify-center mx-auto shadow-inner">
          <Compass className="w-10 h-10 animate-pulse" />
        </div>

        <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#edf7ef] text-[#2d6138] border border-[#9dcea8] inline-block">
          404 — Page Not Found
        </span>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#122214]">
          Destination Not Found
        </h1>

        <p className="text-[#5c685d] text-sm leading-relaxed">
          The page or farm destination you are looking for does not exist or has been relocated. Discover our authentic farm destinations below.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="btn btn-primary text-xs font-bold uppercase tracking-wider py-3.5 px-6 flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            href="/farms"
            className="btn btn-outline text-xs font-bold uppercase tracking-wider py-3.5 px-6 flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            View Destinations
          </Link>
        </div>
      </div>
    </div>
  );
}
