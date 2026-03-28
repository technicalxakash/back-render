import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());


app.get("/seed-admin", async (_req, res) => {
  const admin = await prisma.user.create({
    data: {
      username: "admin",
      password: "admin123",
      role: "admin",
      name: "Super Admin"
    }
  });
  res.json(admin);
});

app.post("/login", async (req, res) => {
  console.log(req.body);
  const { username, password } = req.body;

  const user = await prisma.user.findUnique({
    where: { username }
  });

  if (!user || user.password !== password) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  res.json(user);
});




/* ================= AUTH ================= */

app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await prisma.user.findUnique({ where: { username } });

  if (!user || user.password !== password) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  res.json(user);
});

/* ================= SCHOOLS ================= */

app.get("/schools", async (_req, res) => {
  const schools = await prisma.school.findMany();
  res.json(schools);
});

app.post("/schools", async (req, res) => {
  const school = await prisma.school.create({ data: req.body });
  res.json(school);
});

/* ================= CLASSES ================= */

app.get("/classes", async (_req, res) => {
  const classes = await prisma.class.findMany();
  res.json(classes);
});

app.post("/classes", async (req, res) => {
  const cls = await prisma.class.create({ data: req.body });
  res.json(cls);
});

/* ================= TEACHERS ================= */

app.get("/teachers", async (_req, res) => {
  const teachers = await prisma.user.findMany({
    where: { role: "teacher" }
  });
  res.json(teachers);
});

app.post("/teachers", async (req, res) => {
  const teacher = await prisma.user.create({
    data: { ...req.body, role: "teacher" }
  });
  res.json(teacher);
});

app.delete("/teachers/:id", async (req, res) => {
  await prisma.user.delete({ where: { id: req.params.id } });
  res.json({ message: "Deleted" });
});

/* ================= STUDENTS ================= */

app.get("/students", async (_req, res) => {
  const students = await prisma.student.findMany();
  res.json(students);
});

app.post("/students", async (req, res) => {
  const student = await prisma.student.create({ data: req.body });
  res.json(student);
});

app.put("/students/:id", async (req, res) => {
  const student = await prisma.student.update({
    where: { id: req.params.id },
    data: req.body
  });
  res.json(student);
});

app.delete("/students/:id", async (req, res) => {
  await prisma.student.delete({ where: { id: req.params.id } });
  res.json({ message: "Deleted" });
});


app.delete("/teachers/:id", async (req, res) => {
  await prisma.user.delete({
    where: { id: req.params.id }
  });

  res.json({ message: "Teacher deleted" });
});

app.delete("/students/:id", async (req, res) => {
  await prisma.student.delete({
    where: { id: req.params.id }
  });

  res.json({ message: "Deleted" });
});



/* ================= START ================= */

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});