"use client";

import { useState } from "react";

type TextResponse = {
  id: string | number;
  category: string | null;
  answer_value: string;
};

export default function TextResponseBlock({
  lessonSlug,
  blockType,
  title,
  prompt,
  tabs,
  placeholder,
  responses,
}: {
  lessonSlug: string;
  blockType: string;
  title: string;
  prompt: string;
  tabs: string[];
  placeholder: string;
  responses: TextResponse[];
}) {
  const [selectedTab, setSelectedTab] = useState(tabs[0]);
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    if (!value.trim() || loading) return;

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
          category: selectedTab,
          answer_type: "text",
          answer_value: value.trim(),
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
      console.error("Text response submit failed:", error);
      alert("Save failed. Check the browser console.");
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6">
      <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
      <p className="text-slate-700">{prompt}</p>

      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setSelectedTab(tab)}
            className={`rounded-full px-3 py-1 text-sm ${
              selectedTab === tab
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="min-h-28 w-full rounded-2xl border border-slate-200 p-4"
      />

      <button
        onClick={handleSubmit}
        disabled={loading || !value.trim()}
        className="rounded-2xl bg-slate-900 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Submitting..." : "Share anonymously"}
      </button>

      <div className="space-y-3">
        {responses.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="rounded-full bg-white px-3 py-1 text-xs text-slate-600">
                {item.category || "response"}
              </span>
              <span className="text-xs text-slate-400">anonymous</span>
            </div>
            <p className="text-slate-700">{item.answer_value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}