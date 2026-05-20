"use client";

import PlateCRUD from "@/modules/lpr/components/plates/PlateCRUD";

export default function PlatesPage() {
  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Plate Numbers</h1>

          <p className="text-slate-400 mt-1">
            Manage allowed vehicle plate numbers for the LPR system
          </p>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-5">
          <p className="text-slate-400 text-sm">Module</p>

          <h2 className="text-white text-xl font-semibold mt-2">LPR System</h2>
        </div>

        <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-5">
          <p className="text-slate-400 text-sm">Feature</p>

          <h2 className="text-white text-xl font-semibold mt-2">
            Plate Management
          </h2>
        </div>

        <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-5">
          <p className="text-slate-400 text-sm">Status</p>

          <div className="flex items-center gap-2 mt-3">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />

            <span className="text-green-400 font-medium">Active</span>
          </div>
        </div>
      </div>

      {/* CRUD */}
      <div className="bg-[#0b1120] border border-white/10 rounded-2xl p-6">
        <PlateCRUD />
      </div>
    </div>
  );
}
