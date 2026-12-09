import { useEffect, useState } from "react";
import { Alert, Divider, Paper, Stack, Typography } from "@mui/material";
import { useParams } from "react-router-dom";

import AddEntryForm from "./AddEntryForm";
import EntryDetails from "./EntryDetails";
import patientService from "../services/patients";
import { Diagnosis, Patient } from "../types";

interface Props {
  diagnoses: Diagnosis[];
}

const PatientPage = ({ diagnoses }: Props) => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [error, setError] = useState<string>();

  useEffect(() => {
    if (!id) return;

    let cancelled = false;
    patientService.getById(id)
      .then((result) => {
        if (!cancelled) setPatient(result);
      })
      .catch(() => {
        if (!cancelled) setError("Patient not found or could not be loaded.");
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (!patient) {
    return <Typography>Loading patient...</Typography>;
  }

  return (
    <Stack spacing={2}>
      <Paper variant="outlined" sx={{ p: 3 }}>
        <Typography variant="h4">{patient.name}</Typography>
        <Divider sx={{ my: 2 }} />
        <Stack spacing={1}>
          <Typography><strong>ID:</strong> {patient.id}</Typography>
          <Typography><strong>Date of birth:</strong> {patient.dateOfBirth ?? "Not provided"}</Typography>
          <Typography><strong>SSN:</strong> {patient.ssn ?? "Not provided"}</Typography>
          <Typography><strong>Gender:</strong> {patient.gender}</Typography>
          <Typography><strong>Occupation:</strong> {patient.occupation}</Typography>
        </Stack>
      </Paper>

      <Typography variant="h5">Entries</Typography>
      {patient.entries.length === 0 && <Typography>No entries yet.</Typography>}
      {patient.entries.map((entry) => (
        <EntryDetails key={entry.id} entry={entry} diagnoses={diagnoses} />
      ))}

      <AddEntryForm
        patientId={patient.id}
        onEntryAdded={(entry) => setPatient({ ...patient, entries: patient.entries.concat(entry) })}
      />
    </Stack>
  );
};

export default PatientPage;import { useEffect, useState } from "react";
import { Alert, Divider, Paper, Stack, Typography } from "@mui/material";
import { useParams } from "react-router-dom";

import EntryDetails from "./EntryDetails";
import patientService from "../services/patients";
import { Diagnosis, Patient } from "../types";

interface Props {
  diagnoses: Diagnosis[];
}

const PatientPage = ({ diagnoses }: Props) => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [error, setError] = useState<string>();

  useEffect(() => {
    if (!id) return;

    let cancelled = false;
    patientService.getById(id)
      .then((result) => {
        if (!cancelled) setPatient(result);
      })
      .catch(() => {
        if (!cancelled) setError("Patient not found or could not be loaded.");
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (!patient) {
    return <Typography>Loading patient...</Typography>;
  }

  return (
    <Stack spacing={2}>
      <Paper variant="outlined" sx={{ p: 3 }}>
        <Typography variant="h4">{patient.name}</Typography>
        <Divider sx={{ my: 2 }} />
        <Stack spacing={1}>
          <Typography><strong>ID:</strong> {patient.id}</Typography>
          <Typography><strong>Date of birth:</strong> {patient.dateOfBirth ?? "Not provided"}</Typography>
          <Typography><strong>SSN:</strong> {patient.ssn ?? "Not provided"}</Typography>
          <Typography><strong>Gender:</strong> {patient.gender}</Typography>
          <Typography><strong>Occupation:</strong> {patient.occupation}</Typography>
        </Stack>
      </Paper>

      <Typography variant="h5">Entries</Typography>
      {patient.entries.length === 0 && <Typography>No entries yet.</Typography>}
      {patient.entries.map((entry) => (
        <EntryDetails key={entry.id} entry={entry} diagnoses={diagnoses} />
      ))}
    </Stack>
  );
};

export default PatientPage;
