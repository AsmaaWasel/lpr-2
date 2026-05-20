"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Camera = {
  id: number;
  location: string;
  username: string;
  ip_address: string;
  port: number;
};

type Props = {
  data: Camera[];
  selectedId: number | null;
  onSelect: (id: number) => void;
};

export default function CameraTable({ data, selectedId, onSelect }: Props) {
  return (
    <div className="border border-white/10 rounded-2xl bg-[#0f172a] overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="border-white/10">
            <TableHead />
            <TableHead className="text-slate-300">Location</TableHead>
            <TableHead className="text-slate-300">IP</TableHead>
            <TableHead className="text-slate-300">Port</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((cam) => {
            const selected = selectedId === cam.id;

            return (
              <TableRow
                key={cam.id}
                onClick={() => onSelect(cam.id)}
                className={`cursor-pointer ${selected ? "bg-sky-500/10" : ""}`}
              >
                <TableCell>
                  <input type="checkbox" checked={selected} readOnly />
                </TableCell>

                <TableCell className="text-white">{cam.location}</TableCell>

                <TableCell className="text-slate-300">
                  {cam.ip_address}
                </TableCell>

                <TableCell className="text-slate-300">{cam.port}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
