// API tiruan, hanya untuk pengembangan. Data ada di memori dan token hilang saat server dimatikan.
import { randomUUID } from "node:crypto";
import { createServer } from "node:http";

const PORT = 9090;
const BASE = "/api/v1";
const PASSWORD = "password";

const users = [
  { id: "u1", name: "Alice Admin", email: "admin@lms.test", role: "admin", createdAt: "2026-01-05" },
  { id: "u2", name: "Ian Instructor", email: "instructor@lms.test", role: "instructor", createdAt: "2026-02-11" },
  { id: "u3", name: "Sara Student", email: "student@lms.test", role: "student", createdAt: "2026-03-02" },
  { id: "u4", name: "Budi Student", email: "budi@lms.test", role: "student", createdAt: "2026-04-18" },
  { id: "u5", name: "Dewi Instructor", email: "dewi@lms.test", role: "instructor", createdAt: "2026-05-23" },
];
const courses = [
  { id: "c1", title: "JavaScript Fundamentals", instructorId: "u2", lessons: 12 },
  { id: "c2", title: "React for Beginners", instructorId: "u2", lessons: 16 },
  { id: "c3", title: "Databases 101", instructorId: "u5", lessons: 10 },
];
const enrollments = [
  { studentId: "u3", courseId: "c1", done: 9 },
  { studentId: "u3", courseId: "c2", done: 4 },
  { studentId: "u4", courseId: "c1", done: 3 },
  { studentId: "u4", courseId: "c3", done: 10 },
];

const sessions = new Map();
const sum = (list) => list.reduce((a, b) => a + b, 0);
const publicUser = ({ id, name, email, role }) => ({ id, name, email, role });

const send = (res, status, data = null, message = status < 400 ? "OK" : "Error") => {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ success: status < 400, message, data }));
};

const readJson = async (req) => {
  let raw = "";
  for await (const chunk of req) raw += chunk;
  return JSON.parse(raw || "{}");
};

const tokenOf = (req) => req.headers.authorization?.replace(/^Bearer /, "");

// Hanya peran tertentu yang boleh memanggil endpoint ini.
const guard = (role, build) => (req, res) => {
  const user = sessions.get(tokenOf(req));
  if (!user) return send(res, 401, null, "Unauthenticated");
  if (user.role !== role) return send(res, 403, null, "Forbidden");
  send(res, 200, build(user));
};

const routes = {
  "POST /auth/login": async (req, res) => {
    const { email, password } = await readJson(req);
    const user = users.find((u) => u.email === email);
    if (!user || password !== PASSWORD) return send(res, 401, null, "Invalid email or password");
    const token = randomUUID();
    sessions.set(token, user);
    send(res, 200, { token, user: publicUser(user) }, "Login successful");
  },

  "POST /auth/logout": (req, res) => {
    sessions.delete(tokenOf(req));
    send(res, 200, null, "Logged out");
  },

  "GET /admin/dashboard": guard("admin", () => ({
    stats: [
      { label: "Total users", value: users.length },
      { label: "Instructors", value: users.filter((u) => u.role === "instructor").length },
      { label: "Students", value: users.filter((u) => u.role === "student").length },
      { label: "Courses", value: courses.length },
    ],
    recentUsers: [...users].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5).map((u) => ({ ...publicUser(u), createdAt: u.createdAt })),
  })),

  "GET /instructor/dashboard": guard("instructor", (user) => {
    const mine = courses.filter((c) => c.instructorId === user.id);
    const mineIds = mine.map((c) => c.id);
    const studentIds = new Set(enrollments.filter((e) => mineIds.includes(e.courseId)).map((e) => e.studentId));
    return {
      stats: [
        { label: "Courses taught", value: mine.length },
        { label: "Students", value: studentIds.size },
        { label: "Lessons", value: sum(mine.map((c) => c.lessons)) },
      ],
      courses: mine.map((c) => ({
        id: c.id,
        title: c.title,
        students: enrollments.filter((e) => e.courseId === c.id).length,
        lessons: c.lessons,
      })),
    };
  }),

  "GET /student/dashboard": guard("student", (user) => {
    const mine = enrollments.filter((e) => e.studentId === user.id).map((e) => {
      const course = courses.find((c) => c.id === e.courseId);
      return {
        id: course.id,
        title: course.title,
        instructor: users.find((u) => u.id === course.instructorId).name,
        done: e.done,
        progress: Math.round((e.done / course.lessons) * 100),
      };
    });
    return {
      stats: [
        { label: "Enrolled courses", value: mine.length },
        { label: "Lessons completed", value: sum(mine.map((c) => c.done)) },
        { label: "Average progress", value: mine.length ? Math.round(sum(mine.map((c) => c.progress)) / mine.length) : 0, unit: "%" },
      ],
      courses: mine.map(({ id, title, instructor, progress }) => ({ id, title, instructor, progress })),
    };
  }),
};

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  const handler = pathname.startsWith(BASE) && routes[`${req.method} ${pathname.slice(BASE.length)}`];
  if (!handler) return send(res, 404, null, "Not found");
  try {
    await handler(req, res);
  } catch {
    send(res, 400, null, "Invalid request");
  }
}).listen(PORT, "127.0.0.1", () => console.log(`Mock API: http://localhost:${PORT}${BASE}`));
