import React, { useMemo, useState } from "react";
import { AlertTriangle, Calculator, ChevronRight, Crown, HeartPulse, PawPrint, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const PETS = [
  { id: "cat", label: "Cat", icon: "🐱" },
  { id: "dog", label: "Dog", icon: "🐶" },
  { id: "rabbit", label: "Rabbit", icon: "🐰" },
  { id: "guinea_pig", label: "Guinea Pig", icon: "🐹" },
  { id: "bird", label: "Bird", icon: "🦜" },
  { id: "reptile", label: "Reptile", icon: "🦎" },
  { id: "fish", label: "Fish", icon: "🐠" },
];

const GOALS = [
  { id: "loss", label: "Balanced Weight Care", kcal: 40, note: "For safe, gradual weight loss." },
  { id: "maintain", label: "Daily Wellness", kcal: 50, note: "For healthy maintenance." },
  { id: "gain", label: "Healthy Weight Gain", kcal: 60, note: "For underweight pets needing support." },
  { id: "medical", label: "Medical Support", kcal: 50, note: "Requires vet guidance for the exact diet." },
];

const CONDITIONS = {
  cat: ["Urinary support", "Kidney support", "Diabetes support", "Sensitive stomach", "Kitten growth"],
  dog: ["Weight care", "Kidney support", "Allergy support", "Puppy growth", "Senior support"],
  rabbit: ["Dental support", "Digestive support", "Weight care"],
  guinea_pig: ["Vitamin C support", "Dental support", "Digestive support"],
  bird: ["Seed-only correction", "Feather support", "Weight care"],
  reptile: ["Calcium support", "UVB nutrition support", "Species-specific plan"],
  fish: ["Betta protein diet", "Goldfish digestion", "Water-quality feeding"],
};

const FOOD_KCAL = {
  wet: 0.85,
  dry: 3.6,
  mixed: 1.7,
};

function Card({ children, className = "" }) {
  return <div className={`rounded-[28px] border border-white/10 bg-white/[0.06] shadow-2xl shadow-black/20 backdrop-blur-xl ${className}`}>{children}</div>;
}

function LuxeButton({ children, active, className = "", ...props }) {
  return (
    <button
      {...props}
      className={`rounded-2xl px-4 py-3 text-sm font-semibold transition-all ${
        active
          ? "bg-[#C8A96A] text-black shadow-lg shadow-[#C8A96A]/20"
          : "bg-white/[0.06] text-white/80 hover:bg-white/[0.10] border border-white/10"
      } ${className}`}
    >
      {children}
    </button>
  );
}

function Field({ label, value, onChange, suffix }) {
  return (
    <label className="space-y-2 block">
      <span className="text-xs uppercase tracking-[0.2em] text-white/45">{label}</span>
      <div className="flex items-center rounded-2xl border border-white/10 bg-black/25 px-4 py-3">
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full bg-transparent text-lg font-semibold text-white outline-none"
        />
        <span className="text-sm text-white/45">{suffix}</span>
      </div>
    </label>
  );
}

export default function PawlyticsLuxuryUI() {
  const [step, setStep] = useState(1);
  const [pet, setPet] = useState("cat");
  const [petName, setPetName] = useState("Simba");
  const [weight, setWeight] = useState(4);
  const [goal, setGoal] = useState("loss");
  const [condition, setCondition] = useState("Urinary support");
  const [foodType, setFoodType] = useState("wet");
  const [foodPrice, setFoodPrice] = useState(40);
  const [packSize, setPackSize] = useState(1000);

  const selectedPet = PETS.find((p) => p.id === pet);
  const selectedGoal = GOALS.find((g) => g.id === goal);

  const result = useMemo(() => {
    const calories = weight * selectedGoal.kcal;
    const grams = Math.round(calories / FOOD_KCAL[foodType]);
    const meals = goal === "gain" ? 4 : goal === "medical" ? 3 : 2;
    const perMeal = Math.round(grams / meals);
    const dailyCost = (grams * (foodPrice / Math.max(packSize, 1)));
    const monthlyCost = dailyCost * 30;
    let budget = "Essential";
    if (monthlyCost > 300) budget = "Premium";
    else if (monthlyCost > 150) budget = "Balanced";
    return { calories, grams, meals, perMeal, dailyCost, monthlyCost, budget };
  }, [weight, selectedGoal, foodType, goal, foodPrice, packSize]);

  const conditions = CONDITIONS[pet] || [];

  function nextStep() {
    setStep((s) => Math.min(s + 1, 4));
  }

  function prevStep() {
    setStep((s) => Math.max(s - 1, 1));
  }

  return (
    <div className="min-h-screen bg-[#080808] text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#C8A96A22,transparent_35%),radial-gradient(circle_at_bottom_left,#ffffff10,transparent_30%)]" />
      <div className="relative mx-auto max-w-6xl px-5 py-8 md:py-12">
        <header className="flex items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-[#C8A96A] text-black grid place-items-center shadow-lg shadow-[#C8A96A]/25">
              <PawPrint className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Pawlytics</h1>
              <p className="text-xs uppercase tracking-[0.25em] text-white/45">Smart nutrition. Effortless care.</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-white/70">
            <Crown className="h-4 w-4 text-[#C8A96A]" /> Dubai Luxury Edition
          </div>
        </header>

        <section className="grid lg:grid-cols-[1.05fr_0.95fr] gap-6 items-stretch">
          <Card className="p-6 md:p-8">
            <motion.div key={step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <div>
                <div className="flex items-center gap-2 text-[#C8A96A] text-sm font-semibold mb-3">
                  <Sparkles className="h-4 w-4" /> Step {step} of 4
                </div>
                <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                  {step === 1 && "Tell us about your pet."}
                  {step === 2 && "Choose the care goal."}
                  {step === 3 && "Add your food price."}
                  {step === 4 && `${petName}'s plan is ready.`}
                </h2>
                <p className="text-white/55 mt-3 max-w-xl">
                  {step === 1 && "A calm, concierge-style flow for pet owners who want clear portions, cost, and safety guidance."}
                  {step === 2 && "The app calculates calories first, then converts them into practical daily portions."}
                  {step === 3 && "Use Dubai-friendly pricing to estimate monthly lifestyle cost."}
                  {step === 4 && "A premium summary your user can save, screenshot, or share with their vet."}
                </p>
              </div>

              {step === 1 && (
                <div className="space-y-5">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {PETS.map((p) => (
                      <LuxeButton key={p.id} active={pet === p.id} onClick={() => { setPet(p.id); setCondition((CONDITIONS[p.id] || [""])[0]); }} className="h-24 flex flex-col items-center justify-center gap-2">
                        <span className="text-3xl">{p.icon}</span>
                        <span>{p.label}</span>
                      </LuxeButton>
                    ))}
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <label className="space-y-2 block">
                      <span className="text-xs uppercase tracking-[0.2em] text-white/45">Pet name</span>
                      <input value={petName} onChange={(e) => setPetName(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-4 text-lg font-semibold outline-none" />
                    </label>
                    <Field label="Weight" value={weight} onChange={setWeight} suffix="kg" />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-3">
                    {GOALS.map((g) => (
                      <button key={g.id} onClick={() => setGoal(g.id)} className={`text-left rounded-[24px] border p-5 transition-all ${goal === g.id ? "border-[#C8A96A] bg-[#C8A96A]/15" : "border-white/10 bg-white/[0.05] hover:bg-white/[0.08]"}`}>
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-bold text-lg">{g.label}</h3>
                          <HeartPulse className="h-5 w-5 text-[#C8A96A]" />
                        </div>
                        <p className="text-sm text-white/50 mt-2">{g.note}</p>
                      </button>
                    ))}
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/45 mb-3">Special situation</p>
                    <div className="flex flex-wrap gap-2">
                      {conditions.map((c) => <LuxeButton key={c} active={condition === c} onClick={() => setCondition(c)}>{c}</LuxeButton>)}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/45 mb-3">Food style</p>
                    <div className="grid grid-cols-3 gap-3">
                      <LuxeButton active={foodType === "wet"} onClick={() => setFoodType("wet")}>Wet food</LuxeButton>
                      <LuxeButton active={foodType === "dry"} onClick={() => setFoodType("dry")}>Dry food</LuxeButton>
                      <LuxeButton active={foodType === "mixed"} onClick={() => setFoodType("mixed")}>Mixed</LuxeButton>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Field label="Food price" value={foodPrice} onChange={setFoodPrice} suffix="AED" />
                    <Field label="Pack size" value={packSize} onChange={setPackSize} suffix="g" />
                  </div>
                  <div className="rounded-[24px] bg-[#C8A96A]/10 border border-[#C8A96A]/20 p-5 text-sm text-white/65">
                    Example: if a wet food multipack costs 40 AED and contains 1000g total, enter 40 AED and 1000g.
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-5">
                  <div className="grid md:grid-cols-3 gap-3">
                    <div className="rounded-[24px] bg-[#C8A96A] text-black p-5">
                      <p className="text-sm font-semibold opacity-70">Daily portion</p>
                      <p className="text-4xl font-black mt-1">{result.grams}g</p>
                    </div>
                    <div className="rounded-[24px] bg-white/[0.06] border border-white/10 p-5">
                      <p className="text-sm text-white/45">Meals</p>
                      <p className="text-3xl font-bold mt-1">{result.meals} × {result.perMeal}g</p>
                    </div>
                    <div className="rounded-[24px] bg-white/[0.06] border border-white/10 p-5">
                      <p className="text-sm text-white/45">Monthly cost</p>
                      <p className="text-3xl font-bold mt-1">{result.monthlyCost.toFixed(0)} AED</p>
                    </div>
                  </div>

                  <div className="rounded-[28px] border border-white/10 bg-black/25 p-5">
                    <h3 className="font-bold text-xl mb-2">{selectedPet.icon} {petName}'s concierge summary</h3>
                    <p className="text-white/60 leading-relaxed">
                      {petName} is on a <span className="text-white font-semibold">{selectedGoal.label}</span> plan with <span className="text-white font-semibold">{foodType}</span> food. Estimated daily intake is <span className="text-[#C8A96A] font-bold">{result.grams}g</span>, split into {result.meals} meals. Lifestyle cost is around <span className="text-[#C8A96A] font-bold">{result.monthlyCost.toFixed(0)} AED/month</span>.
                    </p>
                  </div>

                  <div className="rounded-[24px] bg-red-500/10 border border-red-400/20 p-5 flex gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-300 shrink-0" />
                    <p className="text-sm text-red-100/80">Medical plans, sudden weight loss, urinary problems, not eating, vomiting, or severe weakness need a vet. This app should guide, not diagnose.</p>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <button onClick={prevStep} disabled={step === 1} className="text-sm text-white/45 disabled:opacity-30">Back</button>
                {step < 4 ? (
                  <button onClick={nextStep} className="inline-flex items-center gap-2 rounded-2xl bg-[#C8A96A] px-6 py-4 font-bold text-black shadow-lg shadow-[#C8A96A]/20">
                    Continue <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button onClick={() => setStep(1)} className="inline-flex items-center gap-2 rounded-2xl bg-[#C8A96A] px-6 py-4 font-bold text-black shadow-lg shadow-[#C8A96A]/20">
                    Create new plan
                  </button>
                )}
              </div>
            </motion.div>
          </Card>

          <div className="space-y-6">
            <Card className="p-6 md:p-7 min-h-[360px] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm text-white/60">Live Preview</div>
                  <div className="text-5xl">{selectedPet.icon}</div>
                </div>
                <p className="text-white/45 text-sm uppercase tracking-[0.25em]">{selectedGoal.label}</p>
                <h2 className="text-5xl md:text-6xl font-black mt-3 tracking-tight">{result.grams}g</h2>
                <p className="text-white/55 mt-2">per day for {petName}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-10">
                <div className="rounded-[22px] bg-black/30 border border-white/10 p-4">
                  <p className="text-white/40 text-xs">Daily cost</p>
                  <p className="font-bold text-xl">{result.dailyCost.toFixed(2)} AED</p>
                </div>
                <div className="rounded-[22px] bg-black/30 border border-white/10 p-4">
                  <p className="text-white/40 text-xs">Budget</p>
                  <p className="font-bold text-xl">{result.budget}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 md:p-7">
              <div className="flex items-center gap-3 mb-4">
                <Calculator className="h-5 w-5 text-[#C8A96A]" />
                <h3 className="font-bold text-xl">Premium app logic</h3>
              </div>
              <div className="space-y-3 text-sm text-white/55">
                <p>1. Ask less. Guide more.</p>
                <p>2. Show one powerful result screen.</p>
                <p>3. Position prices as monthly lifestyle cost.</p>
                <p>4. Use vet warnings for trust and safety.</p>
              </div>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}