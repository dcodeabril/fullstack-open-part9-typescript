import { useState } from "react";
import type { FormEvent } from "react";
import { Alert, Button, Stack, TextField, Typography } from "@mui/material";

import patientService from "../services/patients";
import { Entry, HealthCheckRating, NewEntry } from "../types";

interface Props {
  patientId: string;
  onEntryAdded: (entry: Entry) => void;
}

const initialValues = {
  date: "",
  description: "",
  specialist: "",
  healthCheckRating: "0",
  diagnosisCodes: ""
};

const AddEntryForm = ({ patientId, onEntryAdded }: Props) => {
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState<string>();

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(undefined);

    const diagnosisCodes = values.diagnosisCodes
      .split(",")
      .map((code) => code.trim())
      .filter((code) => code.length > 0);

    const newEntry: NewEntry = {
      type: "HealthCheck",
      date: values.date,
      description: values.description,
      specialist: values.specialist,
      healthCheckRating: Number(values.healthCheckRating) as HealthCheckRating,
      ...(diagnosisCodes.length > 0 ? { diagnosisCodes } : {})
    };

    try {
      const entry = await patientService.addEntry(patientId, newEntry);
      onEntryAdded(entry);
      setValues(initialValues);
    } catch {
      setError("The backend rejected the entry. Check the fields, rating (0–3), and diagnosis codes.");
    }
  };

  return (
    <Stack component="form" spacing={2} onSubmit={submit}>
      <Typography variant="h6">Add a health check entry</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <TextField
        label="Date"
        value={values.date}
        onChange={(event) => setValues({ ...values, date: event.target.value })}
      />
      <TextField
        label="Description"
        value={values.description}
        onChange={(event) => setValues({ ...values, description: event.target.value })}
      />
      <TextField
        label="Specialist"
        value={values.specialist}
        onChange={(event) => setValues({ ...values, specialist: event.target.value })}
      />
      <TextField
        label="Health check rating (0–3)"
        value={values.healthCheckRating}
        onChange={(event) => setValues({ ...values, healthCheckRating: event.target.value })}
      />
      <TextField
        label="Diagnosis codes (comma-separated)"
        value={values.diagnosisCodes}
        onChange={(event) => setValues({ ...values, diagnosisCodes: event.target.value })}
      />
      <Button type="submit" variant="contained">Add entry</Button>
    </Stack>
  );
};

export default AddEntryForm;
