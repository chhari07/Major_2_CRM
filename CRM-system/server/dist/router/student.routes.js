import express from "express";

import {
  getStudents,
  createStudent,
  deleteStudent,
} from "../controller/student.controller";

const router =
  express.Router();

// GET
router.get(
  "/",
  getStudents
);

// CREATE
router.post(
  "/",
  createStudent
);

// DELETE
router.delete(
  "/:id",
  deleteStudent
);

export default router;