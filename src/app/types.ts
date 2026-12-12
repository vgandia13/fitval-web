// Cómo llegan los datos de mi API de NestJS (los id son números)

export type Plan = {
  id: number;
  name: string;
  monthlyPrice: number;
};

export type GymClass = {
  id: number;
  activity: string;
  room: string;
  startsAt: string; // fecha en texto ISO: "2026-11-02T09:00:00.000Z"
  spots: number;
  trainerName: string;
};

// Lo que se envía para crear una clase (sin id: lo pone la API).
// Sin trainerName: la API lo saca de trainerId (su CreateClassDto no lo acepta)
export type NewGymClass = {
  activity: string;
  room: string;
  startsAt: string;
  spots: number;
  trainerId: number;
};

export type User = {
  id: number;
  email: string;
  role: "member" | "staff";
};
