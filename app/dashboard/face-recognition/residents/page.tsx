"use client";

import ResidentsCRUD from "@/modules/face-recognition/components/ResidentsCRUD";

export default function ResidentsPage() {
  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-white">Residents</h1>
        <p className="text-slate-400 mt-1">
          Manage all residents in the system
        </p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-[#0f172a] p-5 rounded-2xl border border-white/10">
          <p className="text-slate-400 text-sm">Module</p>
          <h2 className="text-white text-xl mt-2">Residents System</h2>
        </div>

        <div className="bg-[#0f172a] p-5 rounded-2xl border border-white/10">
          <p className="text-slate-400 text-sm">Feature</p>
          <h2 className="text-white text-xl mt-2">CRUD Management</h2>
        </div>

        <div className="bg-[#0f172a] p-5 rounded-2xl border border-white/10">
          <p className="text-slate-400 text-sm">Status</p>
          <span className="text-green-400">Active</span>
        </div>
      </div>

      {/* CRUD */}
      <div className="bg-[#0b1120] border border-white/10 rounded-2xl p-6">
        <ResidentsCRUD />
      </div>
    </div>
  );
}
