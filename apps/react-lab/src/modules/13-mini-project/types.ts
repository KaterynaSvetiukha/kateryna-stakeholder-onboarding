export interface Stakeholder {
  id: string;
  name: string;
  email: string;
  role: string;
  organization: string;
  influence: string;
}

export type Status = "idle" | "loading" | "success" | "error";

export interface StakeholderFormValues {
  name: string;
  email: string;
  role: string;
  organization: string;
  influence: string;
}

export type FormErrors = Partial<Record<keyof StakeholderFormValues, string>>;
