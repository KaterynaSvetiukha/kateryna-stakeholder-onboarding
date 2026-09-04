import type { Stakeholder, StakeholderFormValues } from "../types";

let mockDatabase: Stakeholder[] = [
  {
    id: "1",
    name: "Олена Петренко",
    email: "olena@studcit.ua",
    role: "Manager",
    organization: "StudCIT",
    influence: "High",
  },
  {
    id: "2",
    name: "Максим Коваленко",
    email: "max@techcorp.com",
    role: "Developer",
    organization: "TechCorp",
    influence: "Medium",
  },
];

const delay = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms));

let shouldFailNext = false;

const checkSimulatedError = () => {
  if (shouldFailNext) {
    shouldFailNext = false;
    throw new Error("Simulated network error");
  }
};

export const stakeholderApi = {
  failNextRequest: () => {
    shouldFailNext = true;
  },

  list: async (): Promise<Stakeholder[]> => {
    await delay();
    checkSimulatedError();
    return [...mockDatabase];
  },

  create: async (data: StakeholderFormValues): Promise<Stakeholder> => {
    await delay();
    checkSimulatedError();
    const newStakeholder = { ...data, id: crypto.randomUUID() };
    mockDatabase = [...mockDatabase, newStakeholder];

    return newStakeholder;
  },

  update: async (
    id: string,
    data: Partial<Stakeholder>,
  ): Promise<Stakeholder> => {
    await delay();
    checkSimulatedError();
    const index = mockDatabase.findIndex((s) => s.id === id);
    if (index === -1) throw new Error("Stakeholder not found.");
    mockDatabase[index] = { ...mockDatabase[index], ...data };

    return mockDatabase[index];
  },

  remove: async (id: string): Promise<void> => {
    await delay();
    checkSimulatedError();
    const index = mockDatabase.findIndex((s) => s.id === id);
    if (index === -1) throw new Error("Stakeholder not found.");

    mockDatabase = mockDatabase.filter((s) => s.id !== id);
  },
};
