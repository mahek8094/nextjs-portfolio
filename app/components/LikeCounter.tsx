"use client";

import { useState } from "react";

type LikeCounterProps = {
  initialCount?: number;
};

export default function LikeCounter({ initialCount = 0 }: LikeCounterProps) {
  const [votes, setVotes] = useState(initialCount);

  return (
    <button
      type="button"
      onClick={() => setVotes((prev) => prev + 1)}
      className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-sm text-slate-100 hover:border-emerald-400 hover:text-emerald-300 transition-colors"
    >
      <span aria-hidden="true">⭐</span>
      <span>Upvote ({votes})</span>
    </button>
  );
}