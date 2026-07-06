"use client";

import { CheckCircle2 } from "lucide-react";

export default function Toast({ message }: { message: string }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-24 left-1/2 z-[120] flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-2xl lg:bottom-8">
      <CheckCircle2 size={18} className="text-emerald-400" />
      {message}
    </div>
  );
}
