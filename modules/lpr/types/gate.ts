export type Gate = {
  id: number;
  name: string;
  desc: string;

  lat: number | null;
  lng: number | null;

  active: boolean;

  entries_today: number;
  exits_today: number;

  last_entry: string | null;
  last_exit: string | null;

  created_at: string;
};
