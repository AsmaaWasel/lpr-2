"use client";

import { useEffect, useRef, useState } from "react";

import { getPlates } from "@/services/plate";
import { getGates } from "@/services/gate";

type Plate = {
  id: number;
  plate_number_full: string;
  plate_country: string;
};

type Gate = {
  id: number;
  name: string;
  desc: string;
  active: boolean;
};

export default function LiveDemoPage() {
  const [plates, setPlates] = useState<Plate[]>([]);

  const [gates, setGates] = useState<Gate[]>([]);

  const [selectedPlate, setSelectedPlate] = useState<Plate | null>(null);

  const [selectedGate, setSelectedGate] = useState<Gate | null>(null);

  const [gateOpen, setGateOpen] = useState(false);

  const [status, setStatus] = useState<"idle" | "granted" | "denied">("idle");

  const [logs, setLogs] = useState<string[]>([]);

  const gateTimerRef = useRef<NodeJS.Timeout | null>(null);

  // =========================
  // LOAD DATA
  // =========================
  useEffect(() => {
    const load = async () => {
      try {
        const plateData = await getPlates();

        setPlates(plateData);

        const gateData = await getGates();

        setGates(gateData);

        // SET DEFAULT GATE
        if (gateData.length > 0) {
          setSelectedGate(gateData[0]);
        }
      } catch (err) {
        console.log(err);
      }
    };

    load();
  }, []);

  // =========================
  // SIMULATE HARDWARE
  // =========================
  useEffect(() => {
    if (!selectedPlate || !selectedGate) return;

    const simulateTimer = setTimeout(() => {
      // RESET FIRST
      setStatus("idle");

      const allowed = selectedPlate.plate_number_full !== "XYZ999";

      setTimeout(() => {
        if (allowed) {
          setStatus("granted");

          setGateOpen(true);

          setLogs((prev) => [
            `✅ ${selectedPlate.plate_number_full} entered from ${selectedGate.name}`,
            ...prev,
          ]);

          // CLOSE GATE AFTER 3 SEC
          if (gateTimerRef.current) {
            clearTimeout(gateTimerRef.current);
          }

          gateTimerRef.current = setTimeout(() => {
            setGateOpen(false);
          }, 3000);
        } else {
          setStatus("denied");

          setGateOpen(false);

          setLogs((prev) => [
            `❌ ${selectedPlate.plate_number_full} denied at ${selectedGate.name}`,
            ...prev,
          ]);
        }
      }, 300);
    }, 1500);

    return () => {
      clearTimeout(simulateTimer);

      if (gateTimerRef.current) {
        clearTimeout(gateTimerRef.current);
      }
    };
  }, [selectedPlate, selectedGate]);

  return (
    <div className="grid grid-cols-12 gap-6">
      {/* LEFT */}
      <div className="col-span-3 bg-[#0f172a] rounded-2xl border border-white/10 p-4">
        {/* GATES */}
        <h2 className="text-white font-bold mb-3">Gates</h2>

        <div className="space-y-2 mb-6">
          {gates.map((gate) => (
            <button
              key={gate.id}
              onClick={() => setSelectedGate(gate)}
              className={`w-full text-left p-3 rounded-xl transition ${
                selectedGate?.id === gate.id
                  ? "bg-sky-500/20 text-sky-400"
                  : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {gate.name}
            </button>
          ))}
        </div>

        {/* PLATES */}
        <h2 className="text-white font-bold mb-3">Registered Plates</h2>

        <div className="space-y-2">
          {plates.map((plate) => (
            <button
              key={plate.id}
              onClick={() => setSelectedPlate(plate)}
              className={`w-full text-left p-3 rounded-xl transition ${
                selectedPlate?.id === plate.id
                  ? "bg-emerald-500/20 text-emerald-400"
                  : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {plate.plate_number_full}
            </button>
          ))}
        </div>
      </div>

      {/* CENTER */}
      <div className="col-span-6 space-y-6">
        {/* GATE INFO */}
        <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-5">
          <p className="text-slate-400 text-sm">Current Gate</p>

          <h2 className="text-2xl font-bold text-white mt-2">
            {selectedGate?.name || "No Gate"}
          </h2>

          <p className="text-slate-400 mt-1">{selectedGate?.desc}</p>
        </div>

        {/* CAMERA */}
        <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-6 h-[250px] flex flex-col items-center justify-center">
          <p className="text-slate-400 mb-4">Camera Detection</p>

          <div className="bg-white text-black px-10 py-6 rounded-xl text-4xl tracking-[10px] font-bold shadow-2xl">
            {selectedPlate?.plate_number_full || "---"}
          </div>
        </div>

        {/* GATE */}
        <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-6 flex flex-col items-center">
          <p className="text-slate-400 mb-5">Gate Barrier</p>

          <div className="relative w-72 h-40 flex items-center justify-center">
            {/* POLE */}
            <div className="absolute left-0 w-4 h-32 bg-white rounded" />

            {/* BARRIER */}
            <div
              className={`absolute left-2 top-1/2 h-3 w-56 origin-left rounded transition-transform duration-700 ${
                gateOpen ? "-rotate-45 bg-green-400" : "rotate-0 bg-red-400"
              }`}
            />
          </div>

          <div className="mt-8">
            {status === "idle" && (
              <p className="text-slate-400">Waiting for plate detection...</p>
            )}

            {status === "granted" && (
              <div className="text-center">
                <h2 className="text-2xl font-bold text-green-400">
                  ACCESS GRANTED
                </h2>

                <p className="text-slate-300 mt-2">Gate opened successfully</p>
              </div>
            )}

            {status === "denied" && (
              <div className="text-center">
                <h2 className="text-2xl font-bold text-red-400">
                  ACCESS DENIED
                </h2>

                <p className="text-slate-300 mt-2">Vehicle is not authorized</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="col-span-3 bg-[#0f172a] rounded-2xl border border-white/10 p-4">
        <h2 className="text-white font-bold mb-4">Live Logs</h2>

        <div className="space-y-2">
          {logs.map((log, index) => (
            <div
              key={index}
              className="bg-white/5 p-3 rounded-xl text-sm text-slate-300"
            >
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
