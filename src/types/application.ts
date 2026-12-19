export type Status = "applied" | "interview" | "offer" | "rejected";

export interface Application {
  id: string;
  company: string;
  position: string;
  status: Status;
  salary?: string;
  link?: string;
  notes?: string;
  followUpDate?: string;
  contactName?: string;
  contactEmail?: string;
  contactPhone?: string;
  createdAt: number;
}

export type ApplicationInput = Omit<Application, "id" | "createdAt">;
