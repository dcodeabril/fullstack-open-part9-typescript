import express from "express";
import { calculateBmi } from "./bmiCalculator.ts";
import { calculateExercises } from "./exerciseCalculator.ts";

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.use(express.json());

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

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const parseNonNegativeNumber = (value: unknown): number | undefined => {
  if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
    return value;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed) && parsed >= 0) return parsed;
  }
  return undefined;
};

app.post("/exercises", (request, response) => {
  const body: unknown = request.body;
  if (!isRecord(body) || !("daily_exercises" in body) || !("target" in body)) {
    return response.status(400).json({ error: "parameters missing" });
  }

  const target = parseNonNegativeNumber(body.target);
  const rawDailyExercises = body.daily_exercises;
  if (!Array.isArray(rawDailyExercises) || rawDailyExercises.length === 0 || target === undefined) {
    return response.status(400).json({ error: "malformatted parameters" });
  }

  const dailyExercises: number[] = [];
  for (const rawHours of rawDailyExercises) {
    const hours = parseNonNegativeNumber(rawHours);
    if (hours === undefined) {
      return response.status(400).json({ error: "malformatted parameters" });
    }
    dailyExercises.push(hours);
  }

  return response.json(calculateExercises(dailyExercises, target));
});

if (process.argv[1] === import.meta.filename) {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}
