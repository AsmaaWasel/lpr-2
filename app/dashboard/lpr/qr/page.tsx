"use client";

import { useState } from "react";

import { Share2, QrCode } from "lucide-react";

import { generateQR } from "@/services/qr";

export default function QRPage() {
  const [loading, setLoading] = useState(false);

  const [qrData, setQrData] = useState<QRResponse | null>(null);

  // =========================
  // GENERATE QR
  // =========================
  const handleGenerate = async () => {
    try {
      setLoading(true);

      const data = await generateQR();

      setQrData(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // SHARE QR IMAGE
  // =========================
  const handleShare = async () => {
    try {
      if (!qrData) return;

      // FULL IMAGE URL
      const imageUrl = `http://127.0.0.1:8000/${qrData.qr_image}`;

      // FETCH IMAGE
      const response = await fetch(imageUrl);

      const blob = await response.blob();

      // CONVERT TO FILE
      const file = new File([blob], "smartgate-qr.png", {
        type: blob.type,
      });

      // SHARE AS IMAGE
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: "SMARTGATE QR",
          text: "QR Access Code",
          files: [file],
        });
      } else {
        alert("Image sharing is not supported on this device");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">
            QR Access Management
          </h1>

          <p className="text-slate-400 mt-1">Generate visitor QR codes</p>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-white px-5 py-3 rounded-xl"
        >
          {loading ? "Generating..." : "Generate QR"}
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-5">
          <p className="text-slate-400 text-sm">Module</p>

          <h2 className="text-white text-xl font-semibold mt-2">QR Security</h2>
        </div>

        <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-5">
          <p className="text-slate-400 text-sm">Feature</p>

          <h2 className="text-white text-xl font-semibold mt-2">
            QR Generation
          </h2>
        </div>

        <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-5">
          <p className="text-slate-400 text-sm">Max Uses</p>

          <h2 className="text-white text-3xl font-bold mt-2">
            {qrData?.max_uses || 0}
          </h2>
        </div>
      </div>

      {/* QR CARD */}
      <div className="bg-[#0b1120] border border-white/10 rounded-2xl p-6">
        {!qrData ? (
          <div className="h-[500px] flex flex-col items-center justify-center">
            <QrCode size={80} className="text-slate-600 mb-4" />

            <h2 className="text-white text-xl font-semibold">
              No QR Generated
            </h2>

            <p className="text-slate-400 mt-2">Generate a new QR code</p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center">
            {/* QR IMAGE */}
            <div className="bg-white p-5 rounded-2xl shadow-2xl">
              <img
                src={`http://127.0.0.1:8000/${qrData.qr_image}`}
                alt="QR"
                className="w-[320px] h-[320px] object-contain"
              />
            </div>

            {/* MAX USES */}
            <div className="mt-6 bg-[#020617] border border-white/10 rounded-2xl px-6 py-4">
              <p className="text-slate-400 text-sm text-center">Max Uses</p>

              <h2 className="text-white text-4xl font-bold mt-2 text-center">
                {qrData.max_uses}
              </h2>
            </div>

            {/* SHARE BUTTON */}
            <button
              onClick={handleShare}
              className="mt-6 flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-white px-5 py-3 rounded-xl transition"
            >
              <Share2 size={18} />
              Share QR
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
