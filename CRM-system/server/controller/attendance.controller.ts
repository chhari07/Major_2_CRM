import {
  Request,
  Response,
} from "express";

export const getAttendance =
  async (
    req: Request,
    res: Response
  ) => {

    res.status(200).json([
      {
        student:
          "Aman Kumar",
        status:
          "Present",
      },
    ]);
  };

export const createAttendance =
  async (
    req: Request,
    res: Response
  ) => {

    res.status(201).json({
      message:
        "Attendance Created",
    });
  };