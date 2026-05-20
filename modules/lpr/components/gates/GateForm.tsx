"use client";

import { useState } from "react";

type Props = {
  onSubmit: (data: { name: string; desc: string; ip: string }) => void;

  editing?: {
    id: number;
    name: string;
    desc: string;
  } | null;

  onClose: () => void;
};

export default function GateForm({ onSubmit, editing, onClose }: Props) {
  const [form, setForm] = useState({
    name: editing?.name || "",
    desc: editing?.desc || "",
    ip: "",
  });

  const handleChange = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="w-full max-w-md bg-[#0f172a] border border-white/10 rounded-2xl p-6 space-y-5">
        <div>
          <h2 className="text-xl font-semibold text-white">
            {editing ? "Edit Gate" : "Add Gate"}
          </h2>

          <p className="text-slate-400 text-sm mt-1">Manage gate information</p>
        </div>

        {/* NAME */}
        <div className="space-y-2">
          <label className="text-sm text-slate-300">Gate Name</label>

          <input
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="Gate-1"
            className="w-full bg-[#020617] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 outline-none focus:border-sky-500"
          />
        </div>

        {/* DESC */}
        <div className="space-y-2">
          <label className="text-sm text-slate-300">Description</label>

          <input
            value={form.desc}
            onChange={(e) => handleChange("desc", e.target.value)}
            placeholder="Resident entry gate"
            className="w-full bg-[#020617] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 outline-none focus:border-sky-500"
          />
        </div>

        {/* IP */}
        <div className="space-y-2">
          <label className="text-sm text-slate-300">Gate IP</label>

          <input
            value={form.ip}
            onChange={(e) => handleChange("ip", e.target.value)}
            placeholder="https://1.1.1.1"
            className="w-full bg-[#020617] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 outline-none focus:border-sky-500"
          />
        </div>

        {/* ACTIONS */}
        <div className="flex justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white/5 text-slate-300 hover:bg-white/10"
          >
            Cancel
          </button>

          <button
            onClick={() => onSubmit(form)}
            className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
