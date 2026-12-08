import express from "express";
import diagnosesService from "../services/diagnosesService.ts";

const diagnosesRouter = express.Router();

diagnosesRouter.get("/", (_request, response) => {
  response.json(diagnosesService.getAllDiagnoses());
});

export default diagnosesRouter;
