import { useState, type FormEvent } from "react";
import type { NewDiaryEntry, Visibility, Weather } from "../types";

interface DiaryFormProps {
  onCreate: (entry: NewDiaryEntry) => Promise<void>;
}

const weatherOptions: Weather[] = ["sunny", "rainy", "cloudy", "windy", "stormy"];
const visibilityOptions: Visibility[] = ["great", "good", "ok", "poor"];

const DiaryForm = ({ onCreate }: DiaryFormProps) => {
  const [date, setDate] = useState("");
  const [weather, setWeather] = useState<Weather>("sunny");
  const [visibility, setVisibility] = useState<Visibility>("good");
  const [comment, setComment] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onCreate({ date, weather, visibility, comment: comment.trim() || undefined });
    setComment("");
  };

  return (
    <form onSubmit={(event) => void submit(event)}>
      <h2>Add a diary entry</h2>
      <label>
        Date
        <input type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
      </label>
      <fieldset>
        <legend>Weather</legend>
        {weatherOptions.map((option) => (
          <label key={option}>
            <input
              type="radio"
              name="weather"
              value={option}
              checked={weather === option}
              onChange={() => setWeather(option)}
            />
            {option}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>Visibility</legend>
        {visibilityOptions.map((option) => (
          <label key={option}>
            <input
              type="radio"
              name="visibility"
              value={option}
              checked={visibility === option}
              onChange={() => setVisibility(option)}
            />
            {option}
          </label>
        ))}
      </fieldset>
      <label>
        Comment (optional)
        <input value={comment} onChange={(event) => setComment(event.target.value)} />
      </label>
      <button type="submit" disabled={!date}>Add entry</button>
    </form>
  );
};

export default DiaryForm;
