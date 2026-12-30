const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://visitflow-visitor-management-nu.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type"]
}));
app.use(express.json());

// Visitor Schema
const visitorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  company: {
    type: String,
    default: ""
  },
  host: {
    type: String,
    required: true
  },
  purpose: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ["Pending", "Checked In", "Checked Out"],
    default: "Pending"
  }
}, {
  timestamps: true
});

const Visitor = mongoose.model("Visitor", visitorSchema);

// Home Route
app.get("/", (req, res) => {
  res.send("VISITFLOW Backend is Running Successfully!");
});

// Get All Visitors
app.get("/api/visitors", async (req, res) => {
  try {
    const visitors = await Visitor.find().sort({ createdAt: -1 });
    res.status(200).json(visitors);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching visitors",
      error: error.message
    });
  }
});

// Register Visitor
app.post("/api/visitors", async (req, res) => {
  try {
    const {
      name, email, phone, company,
      host, purpose, date, time
    } = req.body;

    if (!name || !email || !phone || !host ||
        !purpose || !date || !time) {
      return res.status(400).json({
        message: "Please fill all required fields"
      });
    }

    const visitor = await Visitor.create({
      name,
      email,
      phone,
      company,
      host,
      purpose,
      date,
      time
    });

    res.status(201).json({
      message: "Visitor registered successfully!",
      visitor
    });

  } catch (error) {
    res.status(500).json({
      message: "Registration failed",
      error: error.message
    });
  }
});

// Update Visitor Status
app.put("/api/visitors/:id/status", async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Checked In",
      "Checked Out"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid visitor status"
      });
    }

    const visitor = await Visitor.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!visitor) {
      return res.status(404).json({
        message: "Visitor not found"
      });
    }

    res.status(200).json({
      message: "Visitor status updated successfully!",
      visitor
    });

  } catch (error) {
    res.status(500).json({
      message: "Status update failed",
      error: error.message
    });
  }
});

// Server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    app.listen(PORT, () => {
      console.log(`VISITFLOW Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB Connection Failed:", error.message);
  });