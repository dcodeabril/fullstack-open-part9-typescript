import { v1 as uuid } from "uuid";
import patients from "../../data/patients.ts";
import type { NewPatientEntry, NonSensitivePatient, Patient } from "../types.ts";

const toNonSensitivePatient = (patient: Patient): NonSensitivePatient => {
  const { ssn, ...nonSensitivePatient } = patient;
  void ssn;
  return nonSensitivePatient;
};

const getAllPatients = (): NonSensitivePatient[] => patients.map(toNonSensitivePatient);

const addPatient = (entry: NewPatientEntry): Patient => {
  const newPatient: Patient = { id: uuid(), ...entry };
  patients.push(newPatient);
  return newPatient;
};

export default { getAllPatients, addPatient };
