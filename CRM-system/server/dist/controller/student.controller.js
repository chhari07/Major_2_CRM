import {
  Request,
  Response,
} from "express";

import Student from "../schema/student.schema";

// GET
export const getStudents =
  async (
    req: Request,
    res: Response
  ) => {

    try {

      const students =
        await Student.find()
          .sort({
            createdAt: -1,
          });

      res.status(200).json(
        students
      );

    } catch (error) {

      res.status(500).json({
        message:
          "Fetch failed",
      });
    }
  };

// CREATE
export const createStudent =
  async (
    req: Request,
    res: Response
  ) => {

    try {

      const student =
        await Student.create(
          req.body
        );

      res.status(201).json(
        student
      );

    } catch (error) {

      res.status(500).json({
        message:
          "Create failed",
      });
    }
  };

// DELETE
export const deleteStudent =
  async (
    req: Request,
    res: Response
  ) => {

    try {

      await Student.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({
        message:
          "Deleted",
      });

    } catch (error) {

      res.status(500).json({
        message:
          "Delete failed",
      });
    }
  };