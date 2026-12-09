import express from "express";

import patientsService from "../services/patientsService.ts";

import { toNewEntry, toNewPatientEntry } from "../utils.ts";

const patientsRouter = express.Router();

patientsRouter.get("/", (_request, response) => {
  response.json(patientsService.getAllPatients());
});

patientsRouter.get("/:id", (request, response) => {
  const patient = patientsService.getPatientById(request.params.id);

  if (!patient) {
    response.status(404).json({ error: "Patient not found" });
    return;
  }

  response.json(patient);
});

patientsRouter.post("/", (request, response) => {
  const result = toNewPatientEntry(request.body);

  if (!result.success) {
    response.status(400).json({ error: result.error.issues });
    return;
  }

  response.json(patientsService.addPatient(result.data));
});

patientsRouter.post("/:id/entries", (request, response) => {
  const result = toNewEntry(request.body);

  if (!result.success) {
    response.status(400).json({ error: result.error.issues });
    return;
  }

  const entry = patientsService.addEntry(request.params.id, result.data);

  if (!entry) {
    response.status(404).json({ error: "Patient not found" });
    return;
  }

  response.status(201).json(entry);
});

export default patientsRouter;
