"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Plate } from "../../types/plate";

type Props = {
  data: Plate[];

  selectedId: number | null;

  onSelect: (id: number) => void;
};

export default function PlateTable({ data, selectedId, onSelect }: Props) {
  return (
    <div className="border border-white/10 rounded-2xl bg-[#0f172a] overflow-hidden">
      <Table>
        {/* HEADER */}
        <TableHeader>
          <TableRow className="border-white/10 hover:bg-transparent">
            <TableHead className="w-[50px]" />

            <TableHead className="text-slate-300">Plate Number</TableHead>

            <TableHead className="text-slate-300">Country</TableHead>
          </TableRow>
        </TableHeader>

        {/* BODY */}
        <TableBody>
          {data.map((plate) => {
            const selected = selectedId === plate.id;

            return (
              <TableRow
                key={plate.id}
                onClick={() => onSelect(plate.id)}
                className={`
                  border-white/5 cursor-pointer transition-all
                  hover:bg-white/5
                  ${selected ? "bg-sky-500/10" : ""}
                `}
              >
                {/* CHECKBOX */}
                <TableCell>
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => onSelect(plate.id)}
                    className="w-4 h-4"
                  />
                </TableCell>

                {/* PLATE */}
                <TableCell className="font-medium text-white">
                  {plate.plate_number_full}
                </TableCell>

                {/* COUNTRY */}
                <TableCell className="text-slate-300">
                  {plate.plate_country}
                </TableCell>
              </TableRow>
            );
          })}

          {data.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={3}
                className="text-center text-slate-500 py-10"
              >
                No plates found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
