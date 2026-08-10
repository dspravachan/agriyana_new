"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, ArrowLeft, Calendar, Users, ShieldCheck, MapPin, Sparkles } from "lucide-react";
import { FARMS, getFarmBySlug } from "@/lib/farms";

function BookingFormContent() {
  const searchParams = useSearchParams();
  const initialFarmSlug = searchParams.get("farm") || FARMS[0].slug;
  const initialPackageId = searchParams.get("package") || "";

  const [step, setStep] = useState<number>(1);
  const [selectedFarmSlug, setSelectedFarmSlug] = useState<string>(initialFarmSlug);
  const [selectedPackageId, setSelectedPackageId] = useState<string>(initialPackageId);
  const [date, setDate] = useState<string>("");
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [requests, setRequests] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const currentFarm = getFarmBySlug(selectedFarmSlug) || FARMS[0];
  const selectedPackage = currentFarm.packages.find((p) => p.id === selectedPackageId) || currentFarm.packages[0];

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 5) setStep(step + 1);
    else setIsSubmitted(true);
  };

  return (
    <div className="pt-28 pb-20 bg-[#fefcf7] min-h-screen">
      <div className="container-site max-w-4xl">

        {/* Official Logo Header */}
        <div className="flex justify-center mb-8">
          <Link href="/" aria-label="Agriyana — Back to home">
            <Image
              src="/logohg.png"
              alt="Agriyana — Roots To Routes. Go!"
              width={160}
              height={80}
              className="object-contain"
              priority
            />
          </Link>
        </div>

        {/* Step Indicator */}
        {!isSubmitted && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4 text-xs uppercase font-bold tracking-wider text-[#6b7280]">
              <span className={step >= 1 ? "text-[#2d6138]" : ""}>1. Choose Farm</span>
              <span className={step >= 2 ? "text-[#2d6138]" : ""}>2. Package</span>
              <span className={step >= 3 ? "text-[#2d6138]" : ""}>3. Date & Guests</span>
              <span className={step >= 4 ? "text-[#2d6138]" : ""}>4. Visitor Info</span>
              <span className={step >= 5 ? "text-[#2d6138]" : ""}>5. Payment</span>
            </div>
            <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#2d6138] transition-all duration-500"
                style={{ width: `${(step / 5) * 100}%` }}
              />
            </div>
          </div>
        )}

        {isSubmitted ? (
          /* CONFIRMATION SCREEN */
          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-[#9dcea8] shadow-2xl text-center space-y-6 animate-in fade-in duration-500">
            <div className="w-20 h-20 rounded-full bg-[#edf7ef] text-[#2d6138] flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h1 className="font-serif text-4xl font-normal text-[#122214]">
              Booking Confirmed!
            </h1>
            <p className="text-[#6b7280] text-base max-w-md mx-auto leading-relaxed">
              Thank you, <strong>{name}</strong>! Your reservation request for <strong>{currentFarm.name}</strong> ({selectedPackage.name}) on <strong>{date || "your selected date"}</strong> has been received.
            </p>

            <div className="p-6 rounded-2xl bg-[#edf7ef] border border-[#9dcea8] text-left max-w-lg mx-auto text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-stone-600">Booking Reference:</span>
                <strong className="text-[#122214]">AGR-{Math.floor(100000 + Math.random() * 900000)}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-600">Destination:</span>
                <strong className="text-[#122214]">{currentFarm.name}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-600">Package:</span>
                <strong className="text-[#122214]">{selectedPackage.name}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-600">Guests:</span>
                <strong className="text-[#122214]">{adults} Adults, {children} Children</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-600">Total Estimated Price:</span>
                <strong className="text-[#b35e1a] text-sm">{selectedPackage.price}</strong>
              </div>
            </div>

            <p className="text-xs text-stone-500">
              A confirmation WhatsApp message and email have been sent to <strong>{phone}</strong>.
            </p>

            <div className="pt-4 flex justify-center gap-4">
              <Link href="/" className="btn btn-primary text-xs font-bold uppercase tracking-wider py-3 px-8">
                Return Home
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleNext} className="bg-white p-8 sm:p-10 rounded-3xl border border-[#f0e8d8] shadow-xl">
            {/* STEP 1: CHOOSE FARM */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="font-serif text-3xl font-bold text-[#122214] mb-2">
                    Step 1: Choose Destination Farm
                  </h2>
                  <p className="text-xs text-[#6b7280]">
                    Select your preferred farm destination for your visit.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {FARMS.map((farm) => {
                    const isSelected = farm.slug === selectedFarmSlug;
                    return (
                      <div
                        key={farm.slug}
                        onClick={() => setSelectedFarmSlug(farm.slug)}
                        className={`cursor-pointer p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                          isSelected
                            ? "border-[#2d6138] bg-[#edf7ef] shadow-md ring-2 ring-[#2d6138]"
                            : "border-[#f0e8d8] hover:border-stone-400 bg-white"
                        }`}
                      >
                        <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-3">
                          <Image src={farm.coverImage} alt={farm.name} fill className="object-cover" />
                        </div>
                        <h3 className="font-serif text-lg font-bold text-[#122214]">{farm.name}</h3>
                        <p className="text-[11px] text-[#6b7280]">{farm.identity}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 2: CHOOSE PACKAGE */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="font-serif text-3xl font-bold text-[#122214] mb-2">
                    Step 2: Choose Experience Package
                  </h2>
                  <p className="text-xs text-[#6b7280]">
                    Select your preferred visit package for <strong>{currentFarm.name}</strong>.
                  </p>
                </div>

                <div className="space-y-4">
                  {currentFarm.packages.map((pkg) => {
                    const isSelected = pkg.id === selectedPackageId || (!selectedPackageId && pkg === currentFarm.packages[0]);
                    return (
                      <div
                        key={pkg.id}
                        onClick={() => setSelectedPackageId(pkg.id)}
                        className={`cursor-pointer p-6 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                          isSelected
                            ? "border-[#2d6138] bg-[#edf7ef] ring-2 ring-[#2d6138]"
                            : "border-[#f0e8d8] hover:border-stone-400 bg-white"
                        }`}
                      >
                        <div>
                          <h3 className="font-serif text-xl font-bold text-[#122214] mb-1">{pkg.name}</h3>
                          <p className="text-xs text-[#6b7280] mb-2">{pkg.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {pkg.includes.map((inc) => (
                              <span key={inc} className="text-[10px] bg-white/80 px-2 py-0.5 rounded border text-stone-700">
                                ✓ {inc}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-2xl font-bold text-[#2d6138]">{pkg.price}</span>
                          <span className="block text-[10px] text-stone-500">{pkg.priceNote}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3: DATE & GUESTS */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="font-serif text-3xl font-bold text-[#122214] mb-2">
                    Step 3: Select Date & Guests
                  </h2>
                  <p className="text-xs text-[#6b7280]">
                    Choose when you want to visit <strong>{currentFarm.name}</strong>.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-lg mx-auto">
                  <div>
                    <label className="block text-xs font-bold text-[#122214] uppercase tracking-wider mb-2">
                      Visit Date
                    </label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full p-3.5 rounded-xl border border-[#f0e8d8] text-sm focus:outline-none focus:ring-2 focus:ring-[#2d6138]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#122214] uppercase tracking-wider mb-2">
                      Adults (Age 12+)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="30"
                      value={adults}
                      onChange={(e) => setAdults(parseInt(e.target.value) || 1)}
                      className="w-full p-3.5 rounded-xl border border-[#f0e8d8] text-sm focus:outline-none focus:ring-2 focus:ring-[#2d6138]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#122214] uppercase tracking-wider mb-2">
                      Children (Age 5–11)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="20"
                      value={children}
                      onChange={(e) => setChildren(parseInt(e.target.value) || 0)}
                      className="w-full p-3.5 rounded-xl border border-[#f0e8d8] text-sm focus:outline-none focus:ring-2 focus:ring-[#2d6138]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: VISITOR INFORMATION */}
            {step === 4 && (
              <div className="space-y-6 max-w-lg mx-auto">
                <div className="text-center mb-8">
                  <h2 className="font-serif text-3xl font-bold text-[#122214] mb-2">
                    Step 4: Visitor Contact Details
                  </h2>
                  <p className="text-xs text-[#6b7280]">
                    We will send instant reservation confirmation to these details.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#122214] uppercase tracking-wider mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ananya Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full p-3.5 rounded-xl border border-[#f0e8d8] text-sm focus:ring-2 focus:ring-[#2d6138]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#122214] uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="ananya@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full p-3.5 rounded-xl border border-[#f0e8d8] text-sm focus:ring-2 focus:ring-[#2d6138]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#122214] uppercase tracking-wider mb-1">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 99450 51194"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full p-3.5 rounded-xl border border-[#f0e8d8] text-sm focus:ring-2 focus:ring-[#2d6138]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#122214] uppercase tracking-wider mb-1">
                      Special Requests / Dietary Needs (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Jain food preferences, high chair for infant..."
                      value={requests}
                      onChange={(e) => setRequests(e.target.value)}
                      className="w-full p-3.5 rounded-xl border border-[#f0e8d8] text-sm focus:ring-2 focus:ring-[#2d6138]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 5: PAYMENT SUMMARY */}
            {step === 5 && (
              <div className="space-y-6 max-w-lg mx-auto">
                <div className="text-center mb-8">
                  <h2 className="font-serif text-3xl font-bold text-[#122214] mb-2">
                    Step 5: Reservation Review & Payment
                  </h2>
                  <p className="text-xs text-[#6b7280]">
                    Review your luxury farm experience summary before confirming.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#edf7ef] border border-[#9dcea8] space-y-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-stone-600">Selected Farm:</span>
                    <strong className="text-[#122214]">{currentFarm.name} ({currentFarm.identity})</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Package:</span>
                    <strong className="text-[#122214]">{selectedPackage.name}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Visit Date:</span>
                    <strong className="text-[#122214]">{date || "Not set"}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Guests:</span>
                    <strong className="text-[#122214]">{adults} Adults, {children} Children</strong>
                  </div>
                  <div className="pt-3 border-t border-[#9dcea8] flex justify-between text-sm">
                    <span className="font-bold text-[#122214]">Estimated Total Amount:</span>
                    <strong className="font-extrabold text-[#b35e1a]">{selectedPackage.price}</strong>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
                  ⚡ <strong>No Immediate Advance Required:</strong> You will pay directly at the farm front desk upon arrival. Online booking reserves your guaranteed slot.
                </div>
              </div>
            )}

            {/* NAV BUTTONS */}
            <div className="mt-10 pt-6 border-t border-[#f0e8d8] flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="btn btn-outline text-xs font-bold py-3 px-6"
                >
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  Back
                </button>
              ) : (
                <div />
              )}

              <button
                type="submit"
                className="btn btn-terra text-xs font-bold uppercase tracking-wider py-3.5 px-8 shadow-lg"
              >
                {step === 5 ? "Confirm Reservation Now" : "Continue to Next Step"}
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="pt-32 text-center text-sm">Loading booking wizard...</div>}>
      <BookingFormContent />
    </Suspense>
  );
}
