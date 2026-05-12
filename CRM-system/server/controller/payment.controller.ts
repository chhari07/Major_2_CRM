import {
  Request,
  Response,
} from "express";

import Payment from "../schema/payment.schema";

// GET PAYMENTS
export const getPayments =
  async (
    req: Request,
    res: Response
  ) => {

    try {

      const payments =
        await Payment.find();

      res.status(200).json(
        payments
      );

    } catch (error) {

      res.status(500).json({
        message:
          "Failed to fetch payments",
      });
    }
  };

// CREATE PAYMENT
export const createPayment =
  async (
    req: Request,
    res: Response
  ) => {

    try {

      const payment =
        await Payment.create(
          req.body
        );

      res.status(201).json(
        payment
      );

    } catch (error) {

      res.status(500).json({
        message:
          "Failed to create payment",
      });
    }
  };

// DELETE PAYMENT
export const deletePayment =
  async (
    req: Request,
    res: Response
  ) => {

    try {

      await Payment.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({
        message:
          "Deleted successfully",
      });

    } catch (error) {

      res.status(500).json({
        message:
          "Delete failed",
      });
    }
  };