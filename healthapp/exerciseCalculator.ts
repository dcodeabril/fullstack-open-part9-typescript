export interface Result {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: 1 | 2 | 3;
  ratingDescription: string;
  target: number;
  average: number;
}

export const calculateExercises = (
  dailyExerciseHours: number[],
  target: number
): Result => {
  if (dailyExerciseHours.length === 0) {
    throw new Error("Provide at least one day's exercise hours.");
  }

  if (!Number.isFinite(target) || target < 0) {
    throw new Error("Target must be a non-negative number.");
  }

  if (dailyExerciseHours.some(hours => !Number.isFinite(hours) || hours < 0)) {
    throw new Error("Daily exercise hours must be non-negative numbers.");
  }

  const periodLength = dailyExerciseHours.length;
  const trainingDays = dailyExerciseHours.filter(hours => hours > 0).length;
  const totalHours = dailyExerciseHours.reduce((total, hours) => total + hours, 0);
  const average = totalHours / periodLength;
  const success = average >= target;
  const targetRatio = target === 0 ? 1 : average / target;

  const rating: Result["rating"] =
    targetRatio >= 1 ? 3 : targetRatio >= 0.75 ? 2 : 1;
  const ratingDescription =
    rating === 3
      ? "good"
      : rating === 2
        ? "not too bad but could be better"
        : "bad";

  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average,
  };
};

const parseNumber = (value: string | undefined, label: string): number => {
  if (value === undefined || value.trim() === "") {
    throw new Error("Missing " + label + ".");
  }

  const parsed = Number(value);
  if (!Number.isFinite(parsed)) {
    throw new Error(label + " must be a number.");
  }
  return parsed;
};

const main = (): void => {
  const args = process.argv.slice(2);
  const target = args.length === 0 ? 2 : parseNumber(args[0], "target");
  const dailyExerciseHours =
    args.length === 0
      ? [3, 0, 2, 4.5, 0, 3, 1]
      : args.slice(1).map((value, index) =>
          parseNumber(value, "day " + (index + 1))
        );

  console.log(calculateExercises(dailyExerciseHours, target));
};

if (process.argv[1] === import.meta.filename) {
  try {
    main();
  } catch (error: unknown) {
    console.error(
      error instanceof Error ? error.message : "Invalid exercise input."
    );
    process.exitCode = 1;
  }
}
