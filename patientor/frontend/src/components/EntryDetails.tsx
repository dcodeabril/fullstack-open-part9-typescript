import { Paper, Stack, Typography } from "@mui/material";

import {
  Diagnosis,
  Entry,
  HealthCheckRating
} from "../types";

interface Props {
  entry: Entry;
  diagnoses: Diagnosis[];
}

const assertNever = (value: never): never => {
  throw new Error(`Unhandled entry type: ${JSON.stringify(value)}`);
};

const EntrySpecificDetails = ({ entry }: Pick<Props, "entry">) => {
  switch (entry.type) {
    case "HealthCheck": {
      const ratingNames: Record<HealthCheckRating, string> = {
        [HealthCheckRating.Healthy]: "Healthy",
        [HealthCheckRating.LowRisk]: "Low risk",
        [HealthCheckRating.HighRisk]: "High risk",
        [HealthCheckRating.CriticalRisk]: "Critical risk"
      };
      return <Typography>Health check rating: {ratingNames[entry.healthCheckRating]}</Typography>;
    }
    case "OccupationalHealthcare":
      return (
        <Stack spacing={0.5}>
          <Typography>Employer: {entry.employerName}</Typography>
          {entry.sickLeave && (
            <Typography>
              Sick leave: {entry.sickLeave.startDate} to {entry.sickLeave.endDate}
            </Typography>
          )}
        </Stack>
      );
    case "Hospital":
      return (
        <Stack spacing={0.5}>
          <Typography>Discharged: {entry.discharge.date}</Typography>
          <Typography>Discharge criteria: {entry.discharge.criteria}</Typography>
        </Stack>
      );
    default:
      return assertNever(entry);
  }
};

const EntryDetails = ({ entry, diagnoses }: Props) => {
  const diagnosisDescriptions = entry.diagnosisCodes?.map((code) => {
    const diagnosis = diagnoses.find((item) => item.code === code);
    return `${code}: ${diagnosis?.name ?? "Unknown diagnosis"}`;
  });

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Stack spacing={0.75}>
        <Typography variant="subtitle1">
          {entry.date} · {entry.type}
        </Typography>
        <Typography>{entry.description}</Typography>
        <Typography variant="body2">Specialist: {entry.specialist}</Typography>
        <EntrySpecificDetails entry={entry} />
        {diagnosisDescriptions?.length ? (
          <Typography variant="body2">
            Diagnoses: {diagnosisDescriptions.join("; ")}
          </Typography>
        ) : (
          <Typography variant="body2">No diagnosis codes</Typography>
        )}
      </Stack>
    </Paper>
  );
};

export default EntryDetails;
