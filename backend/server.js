const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const upload = require("./middleware/uploadMiddleware");

const {
  protect,
  authorizeRoles
} = require("./middleware/authMiddleware");

const app = express();

// ===============================
// CORS CONFIGURATION
// ===============================

const corsOptions = {
  origin: [
    "http://localhost:5173",
    "https://visitflow-visitor-management-nu.vercel.app"
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization"
  ],
  credentials: true,
  optionsSuccessStatus: 204
};

app.use(cors(corsOptions));
app.use(express.json());

// ===============================
// AUTHENTICATION ROUTES
// ===============================

app.use("/api/auth", authRoutes);

// ===============================
// VISITOR MODEL
// ===============================

const visitorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      trim: true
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
    },
    photo: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

const Visitor = mongoose.model("Visitor", visitorSchema);

// ===============================
// HOME ROUTE
// ===============================

app.get("/", (req, res) => {
  res.send("Welcome to VISITFLOW Backend!");
});

// ===============================
// GET ALL VISITORS
// ===============================

app.get(
  "/api/visitors",
  protect,
  authorizeRoles("Admin", "Security", "Employee"),
  async (req, res) => {
    try {
      const visitors = await Visitor.find().sort({
        createdAt: -1
      });

      res.status(200).json(visitors);

    } catch (error) {
      res.status(500).json({
        message: "Error Fetching Visitors",
        error: error.message
      });
    }
  }
);

// ===============================
// REGISTER NEW VISITOR
// ===============================

app.post(
  "/api/visitors",
  protect,
  authorizeRoles("Admin", "Security", "Employee", "Visitor"),
  upload.single("photo"),
  async (req, res) => {
    try {
      const {
        name,
        email,
        phone,
        company,
        host,
        purpose,
        date,
        time
      } = req.body;

      if (
        !name ||
        !email ||
        !phone ||
        !host ||
        !purpose ||
        !date ||
        !time
      ) {
        return res.status(400).json({
          message: "Please fill all required fields"
        });
      }

      const newVisitor = new Visitor({
        name,
        email,
        phone,
        company,
        host,
        purpose,
        date,
        time,
        photo: req.file ? req.file.path : ""
      });

      const savedVisitor = await newVisitor.save();

      res.status(201).json({
        message: "Visitor registered successfully",
        visitor: savedVisitor
      });

    } catch (error) {
  console.error("Registration Error:", error);

  res.status(500).json({
    message: "Error Registering Visitor",
    error: error.message
  });
}
  }
);

// ===============================
// UPDATE VISITOR STATUS
// ===============================

app.put(
  "/api/visitors/:id/status",
  protect,
  authorizeRoles("Admin", "Security"),
  async (req, res) => {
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
        {
          new: true,
          runValidators: true
        }
      );

      if (!visitor) {
        return res.status(404).json({
          message: "Visitor not found"
        });
      }

      res.status(200).json({
        message: "Visitor status updated successfully",
        visitor
      });

    } catch (error) {
      res.status(500).json({
        message: "Error Updating Visitor Status",
        error: error.message
      });
    }
  }
);

// ===============================
// SERVER + DATABASE CONNECTION
// ===============================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected Successfully!");

    app.listen(PORT, () => {
      console.log(`VISITFLOW Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error(
      "Server Connection Failed:",
      error.message
    );

    process.exit(1);
  }
};

startServer();