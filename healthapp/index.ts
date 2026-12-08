import express from "express";
import { calculateBmi } from "./bmiCalculator.ts";

const app = express();
const port = 3003;

app.get("/hello", (_request, response) => {
  response.send("Hello Full Stack!");
});

app.get("/bmi", (request, response) => {
  const heightParameter = request.query.height;
  const weightParameter = request.query.weight;

  if (typeof heightParameter !== "string" || typeof weightParameter !== "string") {
    return response.status(400).json({ error: "malformatted parameters" });
  }

  const height = Number(heightParameter);
  const weight = Number(weightParameter);
  if (!Number.isFinite(height) || height <= 0 || !Number.isFinite(weight) || weight <= 0) {
    return response.status(400).json({ error: "malformatted parameters" });
  }

  try {
    return response.json({ weight, height, bmi: calculateBmi(height, weight) });
  } catch {
    return response.status(400).json({ error: "malformatted parameters" });
  }
});

if (process.argv[1] === import.meta.filename) {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}
