export interface Stakeholder {
  id: string;
  name: string;
  role: string;
  organization: string;
}

export type Status = "idle" | "loading" | "success" | "error";