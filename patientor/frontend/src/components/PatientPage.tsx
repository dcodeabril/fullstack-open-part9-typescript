import { useEffect, useState } from "react";
import { Alert, Divider, Paper, Stack, Typography } from "@mui/material";
import { useParams } from "react-router-dom";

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

      <Divider sx={{ my: 2 }} />
      <Typography variant="h5" sx={{ mb: 1 }}>Entries</Typography>
      {patient.entries.length === 0 && <Typography>No entries yet.</Typography>}
      <Stack spacing={2}>
        {patient.entries.map((entry) => {
          const diagnosisTexts = entry.diagnosisCodes?.map((code) => {
            const diagnosis = diagnoses.find((item) => item.code === code);
            return `${code}: ${diagnosis?.name ?? "Unknown diagnosis"}`;
          });

          return (
            <Paper key={entry.id} variant="outlined" sx={{ p: 2 }}>
              <Typography variant="subtitle1">{entry.date}</Typography>
              <Typography>{entry.description}</Typography>
              {diagnosisTexts?.length ? (
                <Typography variant="body2" color="text.secondary">
                  Diagnoses: {diagnosisTexts.join("; ")}
                </Typography>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No diagnosis codes
                </Typography>
              )}
            </Paper>
          );
        })}
      </Stack>
    </Paper>
  );
};

export default PatientPage;
