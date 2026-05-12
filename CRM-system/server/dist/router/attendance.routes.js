import express from "express";

import {
  getAttendance,
  createAttendance,
} from "../controller/attendance.controller";

const router =
  express.Router();

// GET
router.get(
  "/",
  getAttendance
);

// CREATE
router.post(
  "/",
  createAttendance
);

export default router;