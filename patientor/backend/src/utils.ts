import { z } from "zod";
import { Gender } from "./types.ts";
import type { NewPatientEntry } from "./types.ts";

const isGender = (value: unknown): value is Gender =>
  typeof value === "string" && Object.values(Gender).some((gender) => gender === value);

const newPatientEntrySchema = z.object({
  name: z.string().min(1),
  dateOfBirth: z.string().min(1),
  ssn: z.string().min(1),
  gender: z.custom<Gender>(isGender, { message: "Invalid gender" }),
  occupation: z.string().min(1),
});

export const toNewPatientEntry = (object: unknown) => newPatientEntrySchema.safeParse(object);

export const patientSchema = newPatientEntrySchema;
export type { NewPatientEntry };
