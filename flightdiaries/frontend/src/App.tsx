import { useEffect, useState } from "react";
import axios from "axios";
import DiaryForm from "./components/DiaryForm";
import diaryService from "./services/diaries";
import type { DiaryEntry, NewDiaryEntry, NonSensitiveDiaryEntry } from "./types";

const errorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const body: unknown = error.response?.data;
    if (typeof body === "object" && body !== null && "error" in body) {
      const details = body.error;
      if (typeof details === "string") return details;
      if (Array.isArray(details)) {
        return details
          .map((issue: unknown) => {
            if (typeof issue === "object" && issue !== null && "message" in issue && typeof issue.message === "string") {
              return issue.message;
            }
            return "The request was invalid";
          })
          .join("; ");
      }
    }
    return error.message;
  }
  return error instanceof Error ? error.message : "An unexpected error occurred";
};

const App = () => {
  const [diaries, setDiaries] = useState<NonSensitiveDiaryEntry[]>([]);
  const [notification, setNotification] = useState("");

  useEffect(() => {
    void diaryService
      .getAll()
      .then(setDiaries)
      .catch((error: unknown) => setNotification(`Could not load diaries: ${errorMessage(error)}`));
  }, []);

  const addDiary = async (entry: NewDiaryEntry): Promise<void> => {
    setNotification("");
    try {
      const created: DiaryEntry = await diaryService.create(entry);
      const { id, date, weather, visibility } = created;
      setDiaries((current) => [...current, { id, date, weather, visibility }]);
      setNotification("Diary entry added");
    } catch (error: unknown) {
      setNotification(`Could not add diary entry: ${errorMessage(error)}`);
    }
  };

  return (
    <main>
      <h1>Ilari&apos;s flight diaries</h1>
      {notification && <p role="status" className="notification">{notification}</p>}
      <DiaryForm onCreate={addDiary} />
      <section>
        <h2>Diary entries</h2>
        {diaries.length === 0 ? (
          <p>No diary entries yet.</p>
        ) : (
          <ul>
            {diaries.map((diary) => (
              <li key={diary.id}>
                {diary.date}: {diary.weather}, visibility {diary.visibility}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
};

export default App;
