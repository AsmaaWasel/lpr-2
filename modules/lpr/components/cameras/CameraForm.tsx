"use client";

import { useState } from "react";

type CameraFormData = {
  location: string;
  username: string;
  password: string;
  ip_address: string;
  port: number;
  gate_id: number;
  notes: string;
};

type Props = {
  editing?: Partial<CameraFormData> | null;
  onClose: () => void;
  onSubmit: (data: CameraFormData) => void;
};

export default function CameraForm({ editing, onClose, onSubmit }: Props) {
  const [form, setForm] = useState<CameraFormData>({
    location: editing?.location || "",
    username: editing?.username || "",
    password: editing?.password || "",
    ip_address: editing?.ip_address || "",
    port: editing?.port ?? 554,
    gate_id: editing?.gate_id ?? 1,
    notes: editing?.notes || "",
  });

  const handleChange = <K extends keyof CameraFormData>(
    key: K,
    value: CameraFormData[K],
  ) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-[#0f172a] p-5 rounded-xl w-[450px] space-y-3">
        <h2 className="text-white font-bold">
          {editing ? "Edit Camera" : "Add Camera"}
        </h2>

        <input
          placeholder="Location"
          className="w-full p-2 rounded bg-black/30 text-white"
          value={form.location}
          onChange={(e) => handleChange("location", e.target.value)}
        />

        <input
          placeholder="Username"
          className="w-full p-2 rounded bg-black/30 text-white"
          value={form.username}
          onChange={(e) => handleChange("username", e.target.value)}
        />

        <input
          placeholder="Password"
          type="password"
          className="w-full p-2 rounded bg-black/30 text-white"
          value={form.password}
          onChange={(e) => handleChange("password", e.target.value)}
        />

        <input
          placeholder="IP Address"
          className="w-full p-2 rounded bg-black/30 text-white"
          value={form.ip_address}
          onChange={(e) => handleChange("ip_address", e.target.value)}
        />

        <input
          placeholder="Port"
          type="number"
          className="w-full p-2 rounded bg-black/30 text-white"
          value={form.port}
          onChange={(e) => handleChange("port", Number(e.target.value))}
        />

        <input
          placeholder="Gate ID"
          type="number"
          className="w-full p-2 rounded bg-black/30 text-white"
          value={form.gate_id}
          onChange={(e) => handleChange("gate_id", Number(e.target.value))}
        />

        <input
          placeholder="Notes"
          className="w-full p-2 rounded bg-black/30 text-white"
          value={form.notes}
          onChange={(e) => handleChange("notes", e.target.value)}
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="text-gray-400">
            Cancel
          </button>

          <button
            onClick={() => onSubmit(form)}
            className="bg-sky-500 px-3 py-1 rounded text-white"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
