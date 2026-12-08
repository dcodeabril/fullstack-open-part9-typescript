import { v1 as uuid } from "uuid";

import patients from "../../data/patients.ts";

import type { NewPatientEntry, NonSensitivePatient, Patient } from "../types.ts";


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


export default { getAllPatients, getPatientById, addPatient };
