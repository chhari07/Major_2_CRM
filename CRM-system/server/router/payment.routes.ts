import express from "express";

import {
  getPayments,
  createPayment,
  deletePayment,
} from "../controller/payment.controller";

const router =
  express.Router();

// GET
router.get(
  "/",
  getPayments
);

// CREATE
router.post(
  "/",
  createPayment
);

// DELETE
router.delete(
  "/:id",
  deletePayment
);

export default router;