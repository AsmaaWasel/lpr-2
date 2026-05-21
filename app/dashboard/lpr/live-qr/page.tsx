"use client";

import { useEffect, useRef, useState } from "react";

import { getPlates } from "@/services/plate";
import { getGates } from "@/services/gate";
import { generateQR } from "@/services/qr";

type Plate = {
  id: number;
  plate_number_full: string;
};

type Gate = {
  id: number;
  name: string;
  desc: string;
};

type QRData = {
  token: string;
  max_uses: number;
  qr_image: string;
};

export default function LiveDemoPage() {
  const [plates, setPlates] = useState<Plate[]>([]);
  const [gates, setGates] = useState<Gate[]>([]);

  const [selectedPlate, setSelectedPlate] = useState<Plate | null>(null);

  const [selectedGate, setSelectedGate] = useState<Gate | null>(null);

  const [gateOpen, setGateOpen] = useState(false);

  const [status, setStatus] = useState<"idle" | "granted" | "denied">("idle");

  const [logs, setLogs] = useState<string[]>([]);

  // =========================
  // QR STATES
  // =========================
  const [qrData, setQrData] = useState<QRData | null>(null);

  const [qrStatus, setQrStatus] = useState<"idle" | "granted" | "denied">(
    "idle",
  );

  const [qrGateOpen, setQrGateOpen] = useState(false);

  const gateTimerRef = useRef<NodeJS.Timeout | null>(null);

  // =========================
  // LOAD
  // =========================
  useEffect(() => {
    const load = async () => {
      try {
        const plateData = await getPlates();

        const gateData = await getGates();

        setPlates(plateData);

        setGates(gateData);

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
  // PLATE SIMULATION
  // =========================
  useEffect(() => {
    if (!selectedPlate || !selectedGate) return;

    const timer = setTimeout(() => {
      const allowed = selectedPlate.plate_number_full !== "XYZ999";

      if (allowed) {
        setStatus("granted");

        setGateOpen(true);

        setLogs((prev) => [
          `🚗 ${selectedPlate.plate_number_full} entered from ${selectedGate.name}`,
          ...prev,
        ]);

        if (gateTimerRef.current) {
          clearTimeout(gateTimerRef.current);
        }

        gateTimerRef.current = setTimeout(() => {
          setGateOpen(false);
        }, 3000);
      } else {
        setStatus("denied");

        setGateOpen(false);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [selectedPlate, selectedGate]);

  // =========================
  // GENERATE QR
  // =========================
  const handleGenerateQR = async () => {
    try {
      const qr = await generateQR();

      setQrData(qr);

      setQrStatus("idle");
    } catch (err) {
      console.log(err);
    }
  };

  // =========================
  // SIMULATE QR SCAN
  // =========================
  const handleScanQR = () => {
    if (!qrData || !selectedGate) return;

    setQrStatus("idle");

    setTimeout(() => {
      const allowed = true;

      if (allowed) {
        setQrStatus("granted");

        setQrGateOpen(true);

        setLogs((prev) => [
          `📱 QR scanned successfully at ${selectedGate.name}`,
          ...prev,
        ]);

        setTimeout(() => {
          setQrGateOpen(false);
        }, 3000);
      } else {
        setQrStatus("denied");

        setQrGateOpen(false);
      }
    }, 1200);
  };

  return (
    <div className="grid grid-cols-12 gap-6">
      {/* LEFT */}
      <div className="col-span-3 bg-[#0f172a] rounded-2xl border border-white/10 p-4">
        <h2 className="text-white font-bold mb-3">Gates</h2>

        <div className="space-y-2 mb-6">
          {gates.map((gate) => (
            <button
              key={gate.id}
              onClick={() => setSelectedGate(gate)}
              className={`w-full text-left p-3 rounded-xl ${
                selectedGate?.id === gate.id
                  ? "bg-sky-500/20 text-sky-400"
                  : "bg-white/5 text-slate-300"
              }`}
            >
              {gate.name}
            </button>
          ))}
        </div>

        <h2 className="text-white font-bold mb-3">Plates</h2>

        <div className="space-y-2">
          {plates.map((plate) => (
            <button
              key={plate.id}
              onClick={() => setSelectedPlate(plate)}
              className={`w-full text-left p-3 rounded-xl ${
                selectedPlate?.id === plate.id
                  ? "bg-emerald-500/20 text-emerald-400"
                  : "bg-white/5 text-slate-300"
              }`}
            >
              {plate.plate_number_full}
            </button>
          ))}
        </div>
      </div>

      {/* CENTER */}
      <div className="col-span-6 space-y-6">
        {/* PLATE DEMO */}
        <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-6">
          <h2 className="text-white font-bold mb-5">Plate Detection</h2>

          <div className="bg-white text-black px-10 py-6 rounded-xl text-4xl tracking-[10px] font-bold text-center">
            {selectedPlate?.plate_number_full || "---"}
          </div>

          <div className="mt-6 flex justify-center">
            <div
              className={`h-3 w-56 rounded transition-all duration-700 ${
                gateOpen ? "bg-green-400 rotate-[-25deg]" : "bg-red-400"
              }`}
            />
          </div>

          <div className="text-center mt-6">
            {status === "granted" && (
              <h2 className="text-green-400 text-2xl font-bold">
                ACCESS GRANTED
              </h2>
            )}

            {status === "denied" && (
              <h2 className="text-red-400 text-2xl font-bold">ACCESS DENIED</h2>
            )}
          </div>
        </div>

        {/* QR DEMO */}
        <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-white font-bold">QR Access Demo</h2>

            <button
              onClick={handleGenerateQR}
              className="bg-sky-500 hover:bg-sky-400 text-white px-4 py-2 rounded-xl"
            >
              Generate QR
            </button>
          </div>

          {!qrData ? (
            <div className="h-[250px] flex items-center justify-center text-slate-500">
              No QR Generated
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="bg-white p-4 rounded-2xl">
                <img
                  src={`http://127.0.0.1:8000/${qrData.qr_image}`}
                  className="w-[220px] h-[220px]"
                />
              </div>

              <button
                onClick={handleScanQR}
                className="mt-5 bg-emerald-500 hover:bg-emerald-400 text-white px-5 py-2 rounded-xl"
              >
                Simulate Scan
              </button>

              <div className="mt-6 flex justify-center">
                <div
                  className={`h-3 w-56 rounded transition-all duration-700 ${
                    qrGateOpen ? "bg-green-400 rotate-[-25deg]" : "bg-red-400"
                  }`}
                />
              </div>

              <div className="mt-6">
                {qrStatus === "granted" && (
                  <h2 className="text-green-400 text-2xl font-bold">
                    QR ACCESS GRANTED
                  </h2>
                )}

                {qrStatus === "denied" && (
                  <h2 className="text-red-400 text-2xl font-bold">
                    QR ACCESS DENIED
                  </h2>
                )}
              </div>
            </div>
          )}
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
