const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const propertyRoutes = require("./routes/propertyRoutes");
const requestRoutes = require("./routes/requestRoutes");
const app = express();
// app.use(cors({
//   origin: 'http://localhost:4200',
//   methods: ['GET', 'POST', 'PUT', 'DELETE'],
//   credentials: true
// }));
app.use(cors());
// ✅ CORS FIX
// app.use(cors({
//   origin: "http://localhost:4200",
//   methods: ["GET","POST","PUT","DELETE"],
//   allowedHeaders: ["Content-Type","Authorization"]
// }));

// also allow preflight
app.options('*', cors());

// middleware
app.use(express.json());

// routes
app.use("/api/properties", propertyRoutes);
app.use("/api/requests", requestRoutes);

app.get("/test", (req,res)=>{
  res.send("Backend working");
});
// This is what you want for fetching the list:
router.get('/properties', async (req, res) => {
  try {
    const properties = await Property.find().populate('owner');
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = app;
