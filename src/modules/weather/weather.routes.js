import express from "express";
import authMiddleware from "../../middlewares/auth.middleware.js";
import { getMyFarmWeatherController } from "./weather.controller.js";

const router = express.Router();

/**
 * @swagger
 * /api/weather/farm:
 *   get:
 *     tags: [Weather]
 *     security:
 *       - bearerAuth: []
 */
router.get("/farm", authMiddleware, getMyFarmWeatherController);

export default router;