export interface StakeholderFormValues {
  name: string;
  email: string;
  role: string;
  influence: string;
  notes: string;
}

export type FormErrors = Partial<Record<keyof StakeholderFormValues, string>>;
