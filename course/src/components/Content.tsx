import type { CoursePart } from "../types";
import Part from "./Part";

interface ContentProps {
  parts: CoursePart[];
}

const Content = ({ parts }: ContentProps) => (
  <ul>
    {parts.map((part) => (
      <Part key={part.name} part={part} />
    ))}
  </ul>
);

export default Content;
