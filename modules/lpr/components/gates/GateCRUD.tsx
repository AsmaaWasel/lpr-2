"use client";

import { useEffect, useState } from "react";

import GateTable from "./GateTable";
import GateForm from "./GateForm";

import { useToast } from "@/shared/hooks/use-toast";
import { Gate } from "@/modules/lpr/types/gate";
import { createGate, deleteGate, getGates, updateGate } from "@/services/gate";

type GateFormData = {
  name: string;
  desc: string;
  ip: string;
};

export default function GateCRUD() {
  const [gates, setGates] = useState<Gate[]>([]);

  const [open, setOpen] = useState(false);

  const [editing, setEditing] = useState<Gate | null>(null);

  const [selectedId, setSelectedId] = useState<number | null>(null);

  const toast = useToast();

  const selectedGate = gates.find((g) => g.id === selectedId) || null;

  // LOAD
  useEffect(() => {
    const load = async () => {
      try {
        const data = await getGates();

        setGates(data);
      } catch {
        toast.error("Failed to load gates");
      }
    };

    load();
  }, []);

  // SUBMIT
  const handleSubmit = async (data: GateFormData) => {
    try {
      if (editing) {
        await updateGate(editing.id, data);

        toast.success("Gate updated successfully");
      } else {
        await createGate(data);

        toast.success("Gate created successfully");
      }

      const refreshed = await getGates();

      setGates(refreshed);

      setOpen(false);

      setEditing(null);
    } catch {
      toast.error("Something went wrong");
    }
  };

  // DELETE
  const handleDelete = async () => {
    if (!selectedGate) return;

    try {
      await deleteGate(selectedGate.id);

      toast.success("Gate deleted successfully");

      const refreshed = await getGates();

      setGates(refreshed);

      setSelectedId(null);
    } catch {
      toast.error("Failed to delete gate");
    }
  };

  return (
    <div className="space-y-5">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Gates</h1>

          <p className="text-slate-400 text-sm mt-1">Manage system gates</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setEditing(null);
              setOpen(true);
            }}
            className="bg-sky-500 hover:bg-sky-400 text-white px-4 py-2 rounded-xl"
          >
            Add Gate
          </button>

          <button
            disabled={!selectedGate}
            onClick={() => {
              if (!selectedGate) return;

              setEditing(selectedGate);

              setOpen(true);
            }}
            className="bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white px-4 py-2 rounded-xl"
          >
            Edit
          </button>

          <button
            disabled={!selectedGate}
            onClick={handleDelete}
            className="bg-red-500/20 hover:bg-red-500/30 disabled:opacity-40 text-red-400 px-4 py-2 rounded-xl"
          >
            Delete
          </button>
        </div>
      </div>

      {/* TABLE */}
      <GateTable
        data={gates}
        selectedId={selectedId}
        onSelect={(id) => setSelectedId((prev) => (prev === id ? null : id))}
      />

      {/* MODAL */}
      {open && (
        <GateForm
          editing={editing}
          onClose={() => {
            setOpen(false);
            setEditing(null);
          }}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}
