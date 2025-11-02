import React, { useState, useEffect } from "react";
import { Calendar, Users, ArrowRight, Check, Info, Award, Target, TrendingUp, Shield, Loader } from "lucide-react";
import { getAllPrograms, Program } from '../services/programService';

export default function ProgramsPageV2() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPrograms = async () => {
      try {
        const data = await getAllPrograms();
        setPrograms(data);
        setLoading(false);
      } catch (error) {
        console.error('Error loading programs:', error);
        setLoading(false);
      }
    };

    loadPrograms();
  }, []);

  const batches = programs.map(program => ({
    id: program.id || '',
    name: program.name,
    note: program.name.includes('Premium') ? 'Most Popular' : program.name.includes('Fast') ? 'Quick Preparation' : 'For Working Professionals',
    popular: program.name.includes('Premium'),
    duration: program.duration,
    startDate: program.timing.split('•')[1]?.trim() || 'TBD',
    mode: program.mode,
    batchSize: "25 Students",
    price: program.price,
    features: program.features,
    color: program.name.includes('Premium') ? "from-amber-400 to-orange-500" : program.name.includes('Fast') ? "from-green-400 to-emerald-500" : "from-blue-400 to-indigo-500",
    seatsLeft: 10
  }));

  const formatINR = (amount: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);

  function selectBatch(id: string) {
    setSelectedId(id);
  }

  function goToEnroll() {
    const batch = batches.find((b) => b.id === selectedId);
    if (!batch) return;
    alert(`Enrolling in: ${batch.name}\nPrice: ${formatINR(batch.price)}\n\nIn a real app, this would navigate to /enroll page`);
  }

  const selected = batches.find((b) => b.id === selectedId) ?? null;

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="animate-spin w-10 h-10 text-blue-600 mx-auto mb-3" />
          <p className="text-slate-600">Loading programs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Header */}
      <header className="bg-gradient-to-br from-blue-900 to-slate-900 text-white p-4 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <div className="inline-flex items-center gap-2 bg-amber-400/20 px-3 py-1 rounded-full mb-1 text-xs font-semibold">
                ⭐ Choose a Program
              </div>
              <h1 className="text-lg md:text-2xl font-bold">SSB Coaching — Enroll & Start</h1>
              <p className="text-xs md:text-sm text-blue-200">India's Most Trusted SSB Coaching Academy</p>
            </div>
            <button
              type="button"
              className="ml-3 hidden md:inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-xl text-sm hover:bg-white/20 transition"
              onClick={() => alert("Contact: +91 98765 43210")}
            >
              <Info className="w-4 h-4" /> Help
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        {/* Desktop: Single Row Layout */}
        <div className="hidden md:block p-6">
          <div className="grid grid-cols-3 gap-6 mb-8">
            {batches.map((b) => {
              const isSelected = b.id === selectedId;
              return (
                <article
                  key={b.id}
                  className={`bg-white rounded-2xl shadow-lg overflow-hidden border-2 transition-all hover:shadow-xl ${
                    isSelected ? "ring-4 ring-blue-500 border-blue-500 transform scale-105" : "border-transparent"
                  }`}
                >
                  {b.popular && (
                    <div className={`text-white text-sm font-bold text-center py-3 bg-gradient-to-r ${b.color}`}>
                      ⭐ {b.note}
                    </div>
                  )}

                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2">{b.name}</h3>
                    <p className="text-sm text-slate-600 mb-4">{b.duration} • Starts {b.startDate}</p>
                    
                    <div className="text-3xl font-bold text-blue-600 mb-4">{formatINR(b.price)}</div>
                    
                    <div className="space-y-2 mb-6">
                      {b.features.map((f, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                          <Check className="w-4 h-4 text-green-500" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-sm text-slate-600 mb-4 pb-4 border-b">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span>{b.seatsLeft} seats left</span>
                      </div>
                      <span className="text-xs bg-slate-100 px-2 py-1 rounded">{b.mode}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => selectBatch(b.id)}
                      className={`w-full py-3 rounded-xl font-semibold transition-all ${
                        isSelected
                          ? "bg-blue-600 text-white"
                          : "bg-blue-50 text-blue-700 hover:bg-blue-100"
                      }`}
                    >
                      {isSelected ? "✓ Selected" : "Select This Batch"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Desktop Enroll Button */}
          <div className="flex justify-center mb-12">
            <button
              type="button"
              onClick={goToEnroll}
              disabled={!selected}
              className={`inline-flex items-center gap-3 px-8 py-4 rounded-xl text-lg font-bold transition-all ${
                selected
                  ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl"
                  : "bg-slate-200 text-slate-400 cursor-not-allowed"
              }`}
            >
              {selected ? `Enroll in ${selected.name}` : "Select a Batch to Continue"}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile: Original Layout */}
        <div className="md:hidden p-4 pb-24 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow-sm text-xs">
              <Calendar className="w-4 h-4 text-slate-500" />
              <span className="text-slate-700">Starts soon</span>
            </div>
            <button
              type="button"
              className="bg-white px-3 py-2 rounded-xl text-xs shadow-sm"
              onClick={() => {
                const p = batches.find((b) => b.popular);
                p && selectBatch(p.id);
              }}
            >
              Select Popular
            </button>
          </div>

          <section className="space-y-3">
            {batches.map((b) => {
              const isSelected = b.id === selectedId;
              return (
                <article
                  key={b.id}
                  className={`bg-white rounded-2xl shadow-md overflow-hidden border ${
                    isSelected ? "ring-2 ring-offset-2 ring-blue-500" : "border-transparent"
                  }`}
                >
                  {b.popular && (
                    <div className={`text-white text-xs font-bold text-center py-2 bg-gradient-to-r ${b.color}`}>
                      ⭐ {b.note}
                    </div>
                  )}

                  <div className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="pr-2">
                        <h3 className="text-base font-semibold">{b.name}</h3>
                        <p className="text-xs text-slate-500 mt-1">{b.duration} • Starts {b.startDate}</p>
                        <div className="mt-2 text-xs text-slate-600">{b.features.slice(0, 2).join(" · ")}</div>
                      </div>

                      <div className="flex flex-col items-end">
                        <div className="text-xs text-gray-400">{b.mode}</div>
                        <div className="text-lg font-bold mt-2">{formatINR(b.price)}</div>
                        <div className="text-xs text-slate-500 mt-1">{b.batchSize}</div>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-xs text-slate-600">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span>{b.seatsLeft} seats left</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => selectBatch(b.id)}
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
                          isSelected ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-700"
                        }`}
                      >
                        {isSelected ? <Check className="w-4 h-4" /> : <span className="w-4 h-4" />}
                        {isSelected ? "Selected" : "Select"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          <section className="bg-white p-3 rounded-xl shadow-sm text-xs space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-sm">Need help enrolling?</div>
                <div className="text-slate-600 text-xs">Chat on WhatsApp — quick support for seat selection.</div>
              </div>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-green-500 text-white text-xs"
              >
                WA
              </a>
            </div>
          </section>
        </div>

        {/* About Section - Shows on Both Mobile and Desktop */}
        <section className="bg-gradient-to-br from-slate-900 to-blue-900 text-white p-8 md:p-12">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-4xl font-bold mb-4">Why Choose Our SSB Academy?</h2>
              <p className="text-blue-200 text-sm md:text-base max-w-2xl mx-auto">
                With over 15 years of excellence, we've helped 5000+ candidates crack SSB and join the Indian Armed Forces
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <div className="bg-amber-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold mb-2">92%</div>
                <div className="text-sm text-blue-200">Success Rate</div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <div className="bg-green-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold mb-2">5000+</div>
                <div className="text-sm text-blue-200">Recommended</div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <div className="bg-blue-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold mb-2">15+</div>
                <div className="text-sm text-blue-200">Years Experience</div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <div className="bg-purple-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold mb-2">100%</div>
                <div className="text-sm text-blue-200">Expert Faculty</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm md:text-base">
              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-2xl">🎯</span> Our Programs
                </h3>
                <p className="text-blue-100 leading-relaxed">
                  Designed by ex-SSB interviewers and military officers, our comprehensive programs cover every aspect of SSB preparation. From psychological tests to group tasks, we ensure you're fully prepared for the 5-day SSB process.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-2xl">💪</span> What Makes Us Different
                </h3>
                <p className="text-blue-100 leading-relaxed">
                  Small batch sizes ensure personalized attention. Real-time feedback, one-on-one mentoring, and mock SSB simulations that replicate actual SSB conditions. We don't just train you—we transform you into an officer material.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-2xl">🏆</span> Proven Track Record
                </h3>
                <p className="text-blue-100 leading-relaxed">
                  Our alumni serve in all three forces—Army, Navy, and Air Force. With India's highest SSB recommendation rate, we're the most trusted name in defence coaching. Your success is our mission.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-2xl">🤝</span> Lifetime Support
                </h3>
                <p className="text-blue-100 leading-relaxed">
                  Even after you clear SSB, we continue to guide you through medicals, merit lists, and joining procedures. You're not just a student—you're part of our defence family forever.
                </p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition"
              >
                Talk to Our Counselor <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden">
        <div className="max-w-md mx-auto p-3 bg-white/95 backdrop-blur-sm border-t border-slate-200 flex items-center justify-between gap-3">
          <div className="flex-1">
            {selected ? (
              <>
                <div className="text-xs text-slate-500">Selected</div>
                <div className="font-semibold text-sm">{selected.name}</div>
                <div className="text-xs text-slate-500">{formatINR(selected.price)}</div>
              </>
            ) : (
              <>
                <div className="text-xs text-slate-500">No batch selected</div>
                <div className="font-semibold text-sm">Tap a batch to select</div>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={goToEnroll}
            disabled={!selected}
            className={`inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold ${
              selected ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-500 cursor-not-allowed"
            }`}
          >
            Enroll Now <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Desktop WhatsApp Float */}
      <div className="hidden md:block fixed bottom-6 right-6 z-50">
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 flex items-center justify-center text-white shadow-xl hover:shadow-2xl transition text-xl font-bold"
        >
          WA
        </a>
      </div>
    </div>
  );
}