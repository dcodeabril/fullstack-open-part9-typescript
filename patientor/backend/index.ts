import express from "express";

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.use(express.json());

app.get("/api/ping", (_request, response) => {
  response.send("pong");
});

app.listen(port, () => {
  console.log(`Patientor backend listening on port ${port}`);
});
