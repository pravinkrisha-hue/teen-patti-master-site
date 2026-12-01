"use client";

import { useState } from "react";

// Read-only code box with a copy button (used for the embeddable chart snippet).
export default function CopyBox({ code, label }: { code: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="space-y-2">
      <textarea
        readOnly
        aria-label={label}
        value={code}
        rows={5}
        onFocus={(e) => e.currentTarget.select()}
        className="w-full font-mono text-xs bg-slate-950 text-slate-200 border border-slate-700 rounded-xl p-3"
      />
      <button
        type="button"
        onClick={() => {
          navigator.clipboard
            ?.writeText(code)
            .then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            })
            .catch(() => {});
        }}
        className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm hover:bg-amber-300"
      >
        {copied ? "Copied" : "Copy embed code"}
      </button>
    </div>
  );
}
