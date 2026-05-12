import mongoose from "mongoose";

const paymentSchema =
  new mongoose.Schema(
    {
      name: {
        type: String,
        required: true,
      },

      course: {
        type: String,
        required: true,
      },

      phone: {
        type: String,
        required: true,
      },

      amount: {
        type: Number,
        default: 2500,
      },

      paymentMethod: {
        type: String,
        default: "UPI",
      },

      date: {
        type: String,
      },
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