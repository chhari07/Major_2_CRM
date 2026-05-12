import express from "express";
import mongoose from "mongoose";
import cors from "cors";

// ROUTES
import paymentRoutes from "./router/payment.routes";
import studentRoutes from "./router/student.routes";
import attendanceRoutes from "./router/attendance.routes";
import groupRoutes from "./router/group.routes";

const app = express();

// MIDDLEWARE
app.use(cors());

app.use(express.json());

// API ROUTES
app.use(
  "/api/payments",
  paymentRoutes
);

app.use(
  "/api/students",
  studentRoutes
);

app.use(
  "/api/attendance",
  attendanceRoutes
);

app.use(
  "/api/groups",
  groupRoutes
);

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("CRM API Running");
});

// DATABASE
mongoose
  .connect(
    "mongodb://127.0.0.1:27017/crm-system"
  )
  .then(() =>
    console.log(
      "MongoDB Connected"
    )
  )
  .catch((err) =>
    console.log(err)
  );

// SERVER
const PORT = 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on ${PORT}`
  );
});