const express = require("express");
const { createAppointment, listAppointments } = require("../controllers/appointmentController");
const { auth } = require("../middlewares/auth");

const router = express.Router();

// Protected
router.post("/appointments", auth, createAppointment);
router.get("/appointments", auth, listAppointments);

module.exports = { appointmentRoutes: router };
