import type { CoursePart } from "../types";

interface PartProps {
  part: CoursePart;
}

const assertNever = (part: never): never => {
  throw new Error(`Unhandled course part: ${JSON.stringify(part)}`);
};

const Part = ({ part }: PartProps) => {
  switch (part.kind) {
    case "basic":
      return (
        <li>
          <strong>{part.name}</strong> ({part.exerciseCount} exercises)
          <p>{part.description}</p>
        </li>
      );
    case "group":
      return (
        <li>
          <strong>{part.name}</strong> ({part.exerciseCount} exercises)
          <p>Project exercises: {part.groupProjectCount}</p>
        </li>
      );
    case "background":
      return (
        <li>
          <strong>{part.name}</strong> ({part.exerciseCount} exercises)
          <p>{part.description}</p>
          <p>Background material: {part.backgroundMaterial}</p>
        </li>
      );
    case "special":
      return (
        <li>
          <strong>{part.name}</strong> ({part.exerciseCount} exercises)
          <p>{part.description}</p>
          <p>Requirements: {part.requirements.join(", ")}</p>
        </li>
      );
    default:
      return assertNever(part);
  }
};

export default Part;
