import { Router } from "express";
import sensorAuthMiddleware from "../../middlewares/sensor-auth.middleware.js";
import authMiddleware from "../../middlewares/auth.middleware.js";
import {
  receiveSoilMoistureReading,
  getMyLatestSoilStatus,
  getMySoilHistory,
} from "./sensor.controller.js";

const router = Router();

//endpoint for ESP32
/**
 * @swagger
 * /api/sensor/soil-moisture/readings:
 *   post:
 *     tags: [Sensor]
 */
router.post(
  "/soil-moisture/readings",
  sensorAuthMiddleware,
  receiveSoilMoistureReading
);

//endpoints for dashboard
/**
 * @swagger
 * /api/sensor/soil-moisture/latest:
 *   get:
 *     tags: [Sensor]
 *     security:
 *       - bearerAuth: []
 */
router.get("/soil-moisture/latest", authMiddleware, getMyLatestSoilStatus);

/**
 * @swagger
 * /api/sensor/soil-moisture/history:
 *   get:
 *     tags: [Sensor]
 *     security:
 *       - bearerAuth: []
 */
router.get("/soil-moisture/history", authMiddleware, getMySoilHistory);

export default router;