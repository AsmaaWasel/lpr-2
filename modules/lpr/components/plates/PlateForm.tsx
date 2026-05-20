"use client";

import { useState } from "react";

type Props = {
  onSubmit: (data: {
    plate_number_full: string;
    plate_country: string;
  }) => void;

  editing?: {
    id: number;
    plate_number_full: string;
    plate_country: string;
  } | null;

  onClose: () => void;
};

export default function PlateForm({ onSubmit, editing, onClose }: Props) {
  const [form, setForm] = useState(() => ({
    plate_number_full: editing?.plate_number_full || "",
    plate_country: editing?.plate_country || "Egypt",
  }));

  const handleChange = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSubmit = () => {
    onSubmit(form);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      {/* MODAL */}
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0f172a] p-6 shadow-2xl">
        {/* HEADER */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white">
            {editing ? "Edit Plate" : "Add Plate"}
          </h2>

          <p className="text-slate-400 text-sm mt-1">
            Manage vehicle plate information
          </p>
        </div>

        {/* FORM */}
        <div className="space-y-4">
          {/* PLATE NUMBER */}
          <div className="space-y-2">
            <label className="text-sm text-slate-300">Plate Number</label>

            <input
              className="
                w-full
                rounded-xl
                border border-white/10
                bg-[#111827]
                px-4 py-3
                text-white
                placeholder:text-slate-500
                outline-none
                transition-all
                focus:border-sky-500
                focus:ring-2
                focus:ring-sky-500/20
              "
              placeholder="Enter plate number"
              value={form.plate_number_full}
              onChange={(e) =>
                handleChange("plate_number_full", e.target.value)
              }
            />
          </div>

          {/* COUNTRY */}
          <div className="space-y-2">
            <label className="text-sm text-slate-300">Country</label>

            <select
              className="
                w-full
                rounded-xl
                border border-white/10
                bg-[#111827]
                px-4 py-3
                text-white
                outline-none
                transition-all
                focus:border-sky-500
                focus:ring-2
                focus:ring-sky-500/20
              "
              value={form.plate_country}
              onChange={(e) => handleChange("plate_country", e.target.value)}
            >
              <option value="Egypt">Egypt</option>
            </select>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex justify-end gap-3 mt-8">
          <button
            onClick={onClose}
            className="
              px-4 py-2 rounded-xl
              bg-white/5
              text-slate-300
              hover:bg-white/10
              transition-all
            "
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="
              px-5 py-2 rounded-xl
              bg-sky-500
              text-white
              hover:bg-sky-400
              transition-all
            "
          >
            {editing ? "Update" : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
}
