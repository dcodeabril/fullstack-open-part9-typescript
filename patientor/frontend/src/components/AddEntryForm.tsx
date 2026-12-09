import { useState } from "react";
import type { FormEvent } from "react";
import { Alert, Button, FormControl, InputLabel, MenuItem, Stack, TextField, Typography } from "@mui/material";
import Select, { type SelectChangeEvent } from "@mui/material/Select";

import patientService from "../services/patients";
import { HealthCheckRating } from "../types";
import type { Diagnosis, Entry, NewEntry } from "../types";

type EntryType = Entry["type"];

interface FormValues {
  type: EntryType;
  date: string;
  description: string;
  specialist: string;
  diagnosisCodes: string[];
  healthCheckRating: HealthCheckRating;
  employerName: string;
  sickLeaveStartDate: string;
  sickLeaveEndDate: string;
  dischargeDate: string;
  dischargeCriteria: string;
}

interface Props {
  patientId: string;
  diagnoses: Diagnosis[];
  onEntryAdded: (entry: Entry) => void;
}

const initialValues: FormValues = {
  type: "HealthCheck",
  date: "",
  description: "",
  specialist: "",
  diagnosisCodes: [],
  healthCheckRating: HealthCheckRating.Healthy,
  employerName: "",
  sickLeaveStartDate: "",
  sickLeaveEndDate: "",
  dischargeDate: "",
  dischargeCriteria: ""
};

const AddEntryForm = ({ patientId, diagnoses, onEntryAdded }: Props) => {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [error, setError] = useState<string>();

  const handleDiagnosisChange = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value;
    setValues({
      ...values,
      diagnosisCodes: typeof value === "string" ? value.split(",") : value
    });
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(undefined);

    const sharedFields = {
      date: values.date,
      description: values.description,
      specialist: values.specialist,
      ...(values.diagnosisCodes.length > 0 ? { diagnosisCodes: values.diagnosisCodes } : {})
    };

    let newEntry: NewEntry;

    switch (values.type) {
      case "HealthCheck":
        newEntry = {
          ...sharedFields,
          type: "HealthCheck",
          healthCheckRating: values.healthCheckRating
        };
        break;
      case "OccupationalHealthcare":
        newEntry = {
          ...sharedFields,
          type: "OccupationalHealthcare",
          employerName: values.employerName,
          ...(values.sickLeaveStartDate && values.sickLeaveEndDate
            ? { sickLeave: { startDate: values.sickLeaveStartDate, endDate: values.sickLeaveEndDate } }
            : {})
        };
        break;
      case "Hospital":
        newEntry = {
          ...sharedFields,
          type: "Hospital",
          discharge: {
            date: values.dischargeDate,
            criteria: values.dischargeCriteria
          }
        };
        break;
      default: {
        const unsupportedType: never = values.type;
        throw new Error(`Unsupported entry type: ${unsupportedType}`);
      }
    }

    try {
      const entry = await patientService.addEntry(patientId, newEntry);
      onEntryAdded(entry);
      setValues(initialValues);
    } catch {
      setError("The backend rejected the entry. Check required fields, dates, diagnosis codes, and health rating.");
    }
  };

  return (
    <Stack component="form" spacing={2} onSubmit={submit}>
      <Typography variant="h6">Add an entry</Typography>
      {error && <Alert severity="error">{error}</Alert>}

      <FormControl fullWidth>
        <InputLabel id="entry-type-label">Entry type</InputLabel>
        <Select
          labelId="entry-type-label"
          label="Entry type"
          value={values.type}
          onChange={(event) => setValues({ ...values, type: event.target.value as EntryType })}
        >
          <MenuItem value="HealthCheck">Health check</MenuItem>
          <MenuItem value="OccupationalHealthcare">Occupational healthcare</MenuItem>
          <MenuItem value="Hospital">Hospital</MenuItem>
        </Select>
      </FormControl>

      <TextField
        label="Date"
        type="date"
        value={values.date}
        onChange={(event) => setValues({ ...values, date: event.target.value })}
        slotProps={{ inputLabel: { shrink: true } }}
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

      {values.type === "HealthCheck" && (
        <FormControl fullWidth>
          <InputLabel id="health-rating-label">Health rating</InputLabel>
          <Select
            labelId="health-rating-label"
            label="Health rating"
            value={values.healthCheckRating}
            onChange={(event) => setValues({
              ...values,
              healthCheckRating: Number(event.target.value) as HealthCheckRating
            })}
          >
            <MenuItem value={HealthCheckRating.Healthy}>Healthy (0)</MenuItem>
            <MenuItem value={HealthCheckRating.LowRisk}>Low risk (1)</MenuItem>
            <MenuItem value={HealthCheckRating.HighRisk}>High risk (2)</MenuItem>
            <MenuItem value={HealthCheckRating.CriticalRisk}>Critical risk (3)</MenuItem>
          </Select>
        </FormControl>
      )}

      {values.type === "OccupationalHealthcare" && (
        <>
          <TextField
            label="Employer"
            value={values.employerName}
            onChange={(event) => setValues({ ...values, employerName: event.target.value })}
          />
          <TextField
            label="Sick leave start"
            type="date"
            value={values.sickLeaveStartDate}
            onChange={(event) => setValues({ ...values, sickLeaveStartDate: event.target.value })}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            label="Sick leave end"
            type="date"
            value={values.sickLeaveEndDate}
            onChange={(event) => setValues({ ...values, sickLeaveEndDate: event.target.value })}
            slotProps={{ inputLabel: { shrink: true } }}
          />
        </>
      )}

      {values.type === "Hospital" && (
        <>
          <TextField
            label="Discharge date"
            type="date"
            value={values.dischargeDate}
            onChange={(event) => setValues({ ...values, dischargeDate: event.target.value })}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            label="Discharge criteria"
            value={values.dischargeCriteria}
            onChange={(event) => setValues({ ...values, dischargeCriteria: event.target.value })}
          />
        </>
      )}

      <FormControl fullWidth>
        <InputLabel id="diagnosis-codes-label">Diagnosis codes</InputLabel>
        <Select
          labelId="diagnosis-codes-label"
          multiple
          value={values.diagnosisCodes}
          onChange={handleDiagnosisChange}
          label="Diagnosis codes"
          renderValue={(selected) => selected.join(", ")}
        >
          {diagnoses.map((diagnosis) => (
            <MenuItem key={diagnosis.code} value={diagnosis.code}>
              {diagnosis.code} — {diagnosis.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <Button type="submit" variant="contained">Add entry</Button>
    </Stack>
  );
};

export default AddEntryForm;
