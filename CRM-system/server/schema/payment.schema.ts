import mongoose from "mongoose";

const paymentSchema =
  new mongoose.Schema(
    {
      name: String,

      course: String,

      phone: String,

      amount: Number,

      date: String,
    },
    {
      timestamps: true,
    }
  );

const Payment =
  mongoose.model(
    "Payment",
    paymentSchema
  );

export default Payment;