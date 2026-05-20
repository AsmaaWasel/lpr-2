"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Gate } from "@/modules/lpr/types/gate";

type Props = {
  data: Gate[];

  selectedId: number | null;

  onSelect: (id: number) => void;
};

export default function GateTable({ data, selectedId, onSelect }: Props) {
  return (
    <div className="border border-white/10 rounded-2xl bg-[#0f172a] overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-white/10">
            <TableHead className="w-[60px]" />

            <TableHead className="text-slate-300">Gate Name</TableHead>

            <TableHead className="text-slate-300">Description</TableHead>

            <TableHead className="text-slate-300">Status</TableHead>

            <TableHead className="text-slate-300">Entries</TableHead>

            <TableHead className="text-slate-300">Exits</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((gate) => {
            const selected = selectedId === gate.id;

            return (
              <TableRow
                key={gate.id}
                onClick={() => onSelect(gate.id)}
                className={`cursor-pointer border-white/5 hover:bg-white/5 ${
                  selected ? "bg-sky-500/10" : ""
                }`}
              >
                <TableCell>
                  <input type="checkbox" checked={selected} readOnly />
                </TableCell>

                <TableCell className="text-white font-medium">
                  {gate.name}
                </TableCell>

                <TableCell className="text-slate-300">{gate.desc}</TableCell>

                <TableCell>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      gate.active
                        ? "bg-emerald-500/20 text-emerald-400"
                        : "bg-red-500/20 text-red-400"
                    }`}
                  >
                    {gate.active ? "Active" : "Inactive"}
                  </span>
                </TableCell>

                <TableCell className="text-slate-300">
                  {gate.entries_today}
                </TableCell>

                <TableCell className="text-slate-300">
                  {gate.exits_today}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
