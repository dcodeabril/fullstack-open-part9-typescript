import { z } from "zod";

import { Gender, HealthCheckRating } from "./types.ts";
import type { NewEntry, NewPatientEntry } from "./types.ts";

const isGender = (value: unknown): value is Gender =>
  typeof value === "string" && Object.values(Gender).some((gender) => gender === value);

const newPatientEntrySchema = z.object({
  name: z.string().min(1),
  dateOfBirth: z.string().min(1),
  ssn: z.string().min(1),
  gender: z.custom<Gender>(isGender, { message: "Invalid gender" }),
  occupation: z.string().min(1),
});

const baseEntrySchema = z.object({
  date: z.string().min(1),
  description: z.string().min(1),
  specialist: z.string().min(1),
  diagnosisCodes: z.array(z.string().min(1)).optional(),
});

const hospitalEntrySchema = baseEntrySchema.extend({
  type: z.literal("Hospital"),
  discharge: z.object({
    date: z.string().min(1),
    criteria: z.string().min(1),
  }),
});

const occupationalHealthcareEntrySchema = baseEntrySchema.extend({
  type: z.literal("OccupationalHealthcare"),
  employerName: z.string().min(1),
  sickLeave: z.object({
    startDate: z.string().min(1),
    endDate: z.string().min(1),
  }).optional(),
});

const healthCheckRatingSchema = z.union([
  z.literal(HealthCheckRating.Healthy),
  z.literal(HealthCheckRating.LowRisk),
  z.literal(HealthCheckRating.HighRisk),
  z.literal(HealthCheckRating.CriticalRisk),
]);

const healthCheckEntrySchema = baseEntrySchema.extend({
  type: z.literal("HealthCheck"),
  healthCheckRating: healthCheckRatingSchema,
});

const newEntrySchema = z.discriminatedUnion("type", [
  hospitalEntrySchema,
  occupationalHealthcareEntrySchema,
  healthCheckEntrySchema,
]);

export const toNewPatientEntry = (object: unknown) => newPatientEntrySchema.safeParse(object);
export const toNewEntry = (object: unknown) => newEntrySchema.safeParse(object);

export const patientSchema = newPatientEntrySchema;
export type { NewEntry, NewPatientEntry };
