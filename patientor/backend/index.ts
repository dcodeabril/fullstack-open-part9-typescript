import express from "express";
import cors from "cors";
import diagnosesRouter from "./src/routes/diagnoses.ts";
import patientsRouter from "./src/routes/patients.ts";

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.use(cors());
app.use(express.json());

app.get("/api/ping", (_request, response) => {
  response.send("pong");
});

app.use("/api/diagnoses", diagnosesRouter);
app.use("/api/patients", patientsRouter);

app.listen(port, () => {
  console.log(`Patientor backend listening on port ${port}`);
});
