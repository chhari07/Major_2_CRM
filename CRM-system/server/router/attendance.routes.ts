import express from "express";

const router = express.Router();

// TEST ROUTE
router.get("/", (req, res) => {
  res.json([
    {
      student: "Aman",
      status: "Present",
    },
  ]);
});

export default router;