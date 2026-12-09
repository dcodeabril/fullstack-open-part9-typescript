import { v1 as uuid } from "uuid";

import patients from "../../data/patients.ts";

import type {
  Entry,
  NewEntry,
  NewPatientEntry,
  NonSensitivePatient,
  Patient
} from "../types.ts";

const toNonSensitivePatient = (patient: Patient): NonSensitivePatient => {
  const { ssn, entries, ...nonSensitivePatient } = patient;

  void ssn;
  void entries;

  return nonSensitivePatient;
};

const getAllPatients = (): NonSensitivePatient[] => patients.map(toNonSensitivePatient);

const getPatientById = (id: string): Patient | undefined =>
  patients.find((patient) => patient.id === id);

const addPatient = (entry: NewPatientEntry): Patient => {
  const newPatient: Patient = { id: uuid(), ...entry, entries: [] };

  patients.push(newPatient);

  return newPatient;
};

const addEntry = (patientId: string, entryWithoutId: NewEntry): Entry | undefined => {
  const patient = patients.find((currentPatient) => currentPatient.id === patientId);

  if (!patient) return undefined;

  const entry: Entry = { ...entryWithoutId, id: uuid() };
  patient.entries.push(entry);

  return entry;
};

export default { getAllPatients, getPatientById, addPatient, addEntry };
