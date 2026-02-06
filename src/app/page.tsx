"use client";

import { useState } from "react";
import { WorksheetForm } from "@/components/WorksheetForm";
import { WorksheetView } from "@/components/WorksheetView";
import { Worksheet } from "@/lib/types";

export default function Home() {
  const [worksheet, setWorksheet] = useState<Worksheet | null>(null);

  if (worksheet) {
    return (
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <WorksheetView worksheet={worksheet} onBack={() => setWorksheet(null)} />
      </div>
    );
  }

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
            Maths Worksheet
            <span className="text-emerald-600"> Generator</span>
          </h1>
          <p className="mt-3 text-gray-500 text-lg">
            Create custom Junior Cert &amp; Leaving Cert maths worksheets in
            seconds. Pick your topic, set the difficulty, and print.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 shadow-sm">
          <WorksheetForm onGenerated={setWorksheet} />
        </div>

        {/* Feature pills */}
        <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs text-gray-400">
          {[
            "SEC Syllabus Aligned",
            "AI-Powered",
            "Print-Ready",
            "Answer Key Included",
            "Any Topic",
          ].map((feat) => (
            <span
              key={feat}
              className="rounded-full border border-gray-200 px-3 py-1"
            >
              {feat}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
