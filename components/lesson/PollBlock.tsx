"use client";

import { useMemo, useState } from "react";

type PollOption = {
  label: string;
  value: string;
};

type PollResponse = {
  answer_value: string;
};

export default function PollBlock({
  lessonSlug,
  blockType,
  prompt,
  options,
  responses,
}: {
  lessonSlug: string;
  blockType: string;
  prompt: string;
  options: PollOption[];
  responses: PollResponse[];
}) {
  const [choice, setChoice] = useState("");
  const [loading, setLoading] = useState(false);

  const counts = useMemo(() => {
    const result: Record<string, number> = {};

    for (const option of options) {
      result[option.value] = 0;
    }

    for (const row of responses) {
      if (row.answer_value in result) {
        result[row.answer_value] += 1;
      }
    }

    return result;
  }, [options, responses]);

  const totalVotes = Object.values(counts).reduce((sum, count) => sum + count, 0);

  async function handleSubmit() {
    if (!choice || loading) return;

    try {
      setLoading(true);

      const res = await fetch("/api/responses", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          lesson_slug: lessonSlug,
          block_type: blockType,
          category: null,
          answer_type: "choice",
          answer_value: choice,
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        alert("Save failed: " + (result.error || "Unknown error"));
        setLoading(false);
        return;
      }

      window.location.reload();
    } catch (error) {
      console.error("Poll submit failed:", error);
      alert("Save failed. Check the browser console.");
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6">
      <h2 className="text-2xl font-semibold text-slate-900">📊 Quick Driver Pulse</h2>
      <p className="text-slate-700">{prompt}</p>

      <div className="grid gap-3 md:grid-cols-2">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 p-4"
          >
            <input
              type="radio"
              name={blockType}
              value={option.value}
              checked={choice === option.value}
              onChange={(e) => setChoice(e.target.value)}
            />
            <span className="text-sm text-slate-700">{option.label}</span>
          </label>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading || !choice}
        className="rounded-2xl bg-slate-900 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Submit anonymous vote"}
      </button>

      <div className="space-y-3">
        {options.map((option) => {
          const count = counts[option.value] || 0;
          const percent = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;

          return (
            <div key={option.value} className="space-y-1">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>{option.label}</span>
                <span>
                  {count} vote{count === 1 ? "" : "s"} · {percent}%
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full bg-slate-900 transition-all"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}