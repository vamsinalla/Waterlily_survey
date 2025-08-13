import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/surveys/:id", async (req, res) => {
  const id = Number(req.params.id);
  const survey = await prisma.survey.findUnique({
    where: { id },
    include: { questions: { orderBy: { order: "asc" } } }
  });
  if (!survey) return res.status(404).json({ message: "Not found" });
  res.json(survey);
});

app.post("/api/surveys/:id/responses", async (req, res) => {
  const surveyId = Number(req.params.id);
  const { data } = req.body; // expected object
  if (!data) return res.status(400).json({ message: "Missing data" });
  const created = await prisma.response.create({
    data: { surveyId, data: JSON.stringify(data) }
  });
  res.status(201).json(created);
});

app.get("/api/surveys/:id/responses/:responseId", async (req, res) => {
  const responseId = Number(req.params.responseId);
  const resp = await prisma.response.findUnique({
    where: { id: responseId },
    include: { survey: { include: { questions: true } } }
  });
  if (!resp) return res.status(404).json({ message: "Not found" });
  res.json({
    id: resp.id,
    submittedAt: resp.submittedAt,
    survey: {
      id: resp.survey.id,
      title: resp.survey.title,
      questions: resp.survey.questions
    },
    data: JSON.parse(resp.data)
  });
});

const port = process.env.PORT ? Number(process.env.PORT) : 4000;
app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
