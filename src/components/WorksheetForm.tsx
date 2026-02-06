"use client";

import { useState } from "react";
import { ExamLevel, examLevels, topics, difficulties, Difficulty } from "@/lib/topics";
import { GenerateRequest, Worksheet } from "@/lib/types";

interface WorksheetFormProps {
  onGenerated: (worksheet: Worksheet) => void;
}

export function WorksheetForm({ onGenerated }: WorksheetFormProps) {
  const [examLevel, setExamLevel] = useState<ExamLevel>("leaving-cert");
  const [topic, setTopic] = useState("");
  const [customTopic, setCustomTopic] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("Medium");
  const [questionCount, setQuestionCount] = useState(8);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const currentTopics = topics[examLevel];
  const selectedTopic = topic === "__custom__" ? customTopic : topic;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedTopic.trim()) {
      setError("Please select or enter a topic.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const body: GenerateRequest = {
        examLevel,
        topic: selectedTopic.trim(),
        difficulty,
        questionCount,
      };

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Generation failed");
      }

      const worksheet: Worksheet = await res.json();
      onGenerated(worksheet);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Exam Level Toggle */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Exam Level
        </label>
        <div className="flex rounded-lg border border-gray-200 overflow-hidden">
          {examLevels.map((level) => (
            <button
              key={level.value}
              type="button"
              onClick={() => {
                setExamLevel(level.value);
                setTopic("");
              }}
              className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
                examLevel === level.value
                  ? "bg-emerald-600 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              {level.label}
            </button>
          ))}
        </div>
      </div>

      {/* Topic Selection */}
      <div>
        <label
          htmlFor="topic"
          className="block text-sm font-semibold text-gray-700 mb-2"
        >
          Topic
        </label>
        <select
          id="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
        >
          <option value="">Choose a topic...</option>
          {currentTopics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
          <option value="__custom__">Custom topic...</option>
        </select>
        {topic === "__custom__" && (
          <input
            type="text"
            placeholder="Enter your custom topic, e.g. 'Quadratic Equations'"
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            className="mt-2 w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-800 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
          />
        )}
      </div>

      {/* Difficulty */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Difficulty
        </label>
        <div className="flex gap-3">
          {difficulties.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDifficulty(d)}
              className={`flex-1 py-3 px-4 rounded-lg text-sm font-medium border transition-colors ${
                difficulty === d
                  ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                  : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Question Count */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Number of Questions: <span className="text-emerald-600">{questionCount}</span>
        </label>
        <input
          type="range"
          min={3}
          max={20}
          value={questionCount}
          onChange={(e) => setQuestionCount(Number(e.target.value))}
          className="w-full accent-emerald-600"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>3</span>
          <span>20</span>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-emerald-600 py-3.5 px-6 text-white font-semibold text-sm hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <svg
              className="animate-spin h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Generating Worksheet...
          </>
        ) : (
          "Generate Worksheet"
        )}
      </button>
    </form>
  );
}
