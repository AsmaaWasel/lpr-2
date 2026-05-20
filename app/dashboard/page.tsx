import AppLayout from "@/shared/layout/AppLayout";
import LPRDashboard from "./lpr/page";

export default function Home() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <LPRDashboard />

      <p className="text-slate-400 mt-2">Welcome to SMARTGATE System 🚗</p>
    </div>
  );
}
