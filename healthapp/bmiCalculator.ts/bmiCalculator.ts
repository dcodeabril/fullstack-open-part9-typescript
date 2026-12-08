export type BmiCategory = "Underweight" | "Normal range" | "Overweight" | "Obese";

export const calculateBmi = (heightCm: number, weightKg: number): BmiCategory => {
  if (!Number.isFinite(heightCm) || heightCm <= 0) {
    throw new Error("Height must be a positive number of centimeters.");
  }
  if (!Number.isFinite(weightKg) || weightKg <= 0) {
    throw new Error("Weight must be a positive number of kilograms.");
  }

  const heightMetres = heightCm / 100;
  const bmi = weightKg / (heightMetres * heightMetres);

  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal range";
  if (bmi < 30) return "Overweight";
  return "Obese";
};

const parsePositiveNumber = (value: string | undefined, label: string): number => {
  if (value === undefined || value.trim() === "") {
    throw new Error(`Missing ${label}.`);
  }

  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`${label} must be a positive number.`);
  }
  return parsed;
};

const main = (): void => {
  const args = process.argv.slice(2);
  const heightCm = args.length === 0 ? 180 : parsePositiveNumber(args[0], "height");
  const weightKg = args.length === 0 ? 74 : parsePositiveNumber(args[1], "weight");

  if (args.length === 1 || args.length > 2) {
    throw new Error("Usage: npm run calculateBmi <height-cm> <weight-kg>");
  }

  console.log(calculateBmi(heightCm, weightKg));
};

if (process.argv[1] === import.meta.filename) {
  try {
    main();
  } catch (error: unknown) {
    console.error(error instanceof Error ? error.message : "Invalid BMI input.");
    process.exitCode = 1;
  }
}
