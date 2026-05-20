"use client";

import { useEffect, useState } from "react";
import {
  getPlates,
  createPlate,
  updatePlate,
  deletePlate,
} from "@/services/plate";

import PlateTable from "./PlateTable";
import PlateForm from "./PlateForm";
import { Plate } from "../../types/plate";
import { useToast } from "@/shared/hooks/use-toast";

type PlateFormData = {
  plate_number_full: string;
  plate_country: string;
};

export default function PlateCRUD() {
  const [plates, setPlates] = useState<Plate[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Plate | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selectedPlate = plates.find((p) => p.id === selectedId) || null;
  const toast = useToast();

  // =========================
  // LOAD (FIXED - NO useCallback)
  // =========================
  useEffect(() => {
    const load = async () => {
      try {
        const data = await getPlates();
        setPlates(data);
      } catch (error) {
        toast.error("Failed to load plates");
      }
    };

    load();
  }, []);

  // =========================
  // SUBMIT
  // =========================
  const handleSubmit = async (data: PlateFormData) => {
    try {
      if (editing) {
        await updatePlate(editing.id, data);

        toast.success("Plate updated successfully");
      } else {
        await createPlate(data);

        toast.success("Plate created successfully");
      }

      setOpen(false);
      setEditing(null);

      const refreshed = await getPlates();
      setPlates(refreshed);
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  // =========================
  // DELETE
  // =========================
  const handleDelete = async (id: number) => {
    try {
      await deletePlate(id);

      toast.success("Plate deleted successfully");

      const refreshed = await getPlates();
      setPlates(refreshed);
    } catch (error) {
      toast.error("Failed to delete plate");
    }
  };

  return (
    <div className="space-y-4">
      {/* HEADER */}
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Plate Numbers</h1>

          <p className="text-slate-400 text-sm mt-1">Manage allowed vehicles</p>
        </div>

        <div className="flex items-center gap-3">
          {/* ADD */}
          <button
            onClick={() => {
              setEditing(null);
              setOpen(true);
            }}
            className="bg-sky-500 hover:bg-sky-400 text-white px-4 py-2 rounded-xl"
          >
            Add Plate
          </button>

          {/* EDIT */}
          <button
            disabled={!selectedPlate}
            onClick={() => {
              if (!selectedPlate) return;

              setEditing(selectedPlate);
              setOpen(true);
            }}
            className="bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white px-4 py-2 rounded-xl"
          >
            Edit
          </button>

          {/* DELETE */}
          <button
            disabled={!selectedPlate}
            onClick={async () => {
              if (!selectedPlate) return;

              await handleDelete(selectedPlate.id);
              setSelectedId(null);
            }}
            className="bg-red-500/20 hover:bg-red-500/30 disabled:opacity-40 text-red-400 px-4 py-2 rounded-xl"
          >
            Delete
          </button>
        </div>
      </div>

      {/* TABLE */}
      <PlateTable
        data={plates}
        selectedId={selectedId}
        onSelect={(id) => {
          setSelectedId((prev) => (prev === id ? null : id));
        }}
      />

      {/* FORM */}
      {open && (
        <PlateForm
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
