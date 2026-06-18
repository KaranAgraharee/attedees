import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

app.use(cors());

mongoose.connect(
  "mongodb+srv://karanagraharee:krn010104@cluster0.jb9px.mongodb.net/Webinar"
);

console.log("Connected to MongoDB");
// Existing collection ko direct access
const Registration = mongoose.connection.collection("registrations");

app.get("/", (req, res) => {
  res.send("Attendees API Running");
});

app.get("/attendees", async (req, res) => {
  try {
    const attendees = await Registration.find(
      { paymentStatus: "paid" },
      {
        projection: {
          name: 1,
          email: 1,
          amount: 1,
          createdAt: 1,
        },
      }
    ).toArray();

    res.json(attendees);
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});