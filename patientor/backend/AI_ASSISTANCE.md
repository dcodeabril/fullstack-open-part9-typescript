# AI assistance disclosure

AI assistance was used to draft and extend this Patientor backend, including its Express routes, sample data types, safe patient response, and Zod validation.

For Full Stack Open TypeScript Chapter 6, Exercise 23, AI assistance implemented the `Entry` type and the `entries` field, initialized entries for patients, updated the non-sensitive patient type to omit `ssn` and `entries`, and added `GET /api/patients/:id` with a not-found response.

For Exercises 24–32, AI assistance also helped implement the patient detail page and routing, diagnosis loading and display, exhaustive rendering of the three entry types, validated entry creation in the backend, frontend entry submission, and forms for HealthCheck, OccupationalHealthcare, and Hospital entries. The forms use date inputs, diagnosis selection, and a constrained health rating.

For Exercise 33, AI assistance added a Playwright browser test suite and the GitHub Actions workflow that builds and checks the Patientor apps and runs the browser tests.

Diego should review and understand each change before submitting it for the course.
