"use client";

import { useEffect, useState } from "react";

import { useToast } from "@/shared/hooks/use-toast";

import {
  getCameras,
  createCamera,
  updateCamera,
  deleteCamera,
} from "@/services/cameras";

import CameraTable from "./CameraTable";
import CameraForm from "./CameraForm";

type CameraFormData = {
  location: string;
  username: string;
  password: string;
  ip_address: string;
  port: number;
  gate_id: number;
  notes?: string;
};

export default function CameraCRUD() {
  const [cameras, setCameras] = useState<Camera[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Camera | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const toast = useToast();

  const selectedCamera = cameras.find((c) => c.id === selectedId) || null;

  // LOAD
  useEffect(() => {
    const load = async () => {
      try {
        const data = await getCameras();
        setCameras(data);
      } catch {
        toast.error("Failed to load cameras");
      }
    };

    load();
  }, []);

  // SUBMIT
  const handleSubmit = async (data: CameraFormData) => {
    try {
      if (editing) {
        await updateCamera(editing.id, data);
        toast.success("Camera updated successfully");
      } else {
        await createCamera(data);
        toast.success("Camera created successfully");
      }

      const refreshed = await getCameras();
      setCameras(refreshed);

      setOpen(false);
      setEditing(null);
      setSelectedId(null);
    } catch {
      toast.error("Something went wrong");
    }
  };

  // DELETE
  const handleDelete = async () => {
    if (!selectedCamera) return;

    try {
      await deleteCamera(selectedCamera.id);
      toast.success("Camera deleted successfully");

      const refreshed = await getCameras();
      setCameras(refreshed);

      setSelectedId(null);
    } catch {
      toast.error("Failed to delete camera");
    }
  };

  return (
    <div className="space-y-5">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Cameras</h1>
          <p className="text-slate-400 text-sm mt-1">Manage system cameras</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setEditing(null);
              setOpen(true);
            }}
            className="bg-sky-500 hover:bg-sky-400 text-white px-4 py-2 rounded-xl"
          >
            Add Camera
          </button>

          <button
            disabled={!selectedCamera}
            onClick={() => {
              if (!selectedCamera) return;
              setEditing(selectedCamera);
              setOpen(true);
            }}
            className="bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white px-4 py-2 rounded-xl"
          >
            Edit
          </button>

          <button
            disabled={!selectedCamera}
            onClick={handleDelete}
            className="bg-red-500/20 hover:bg-red-500/30 disabled:opacity-40 text-red-400 px-4 py-2 rounded-xl"
          >
            Delete
          </button>
        </div>
      </div>

      {/* TABLE */}
      <CameraTable
        data={cameras}
        selectedId={selectedId}
        onSelect={(id) => setSelectedId((prev) => (prev === id ? null : id))}
      />

      {/* FORM */}
      {open && (
        <CameraForm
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
