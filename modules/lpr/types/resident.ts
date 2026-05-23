export type Resident = {
  id: number;

  full_name: string;
  phone_number: string;
  national_id: string;
  type: string;

  notes?: string;

  email?: string;
  full_name_ar?: string;
  address?: string;

  birth_date?: string | null;
  gender?: string;

  issue_date?: string | null;
  expiry_date?: string | null;
};
