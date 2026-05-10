import { Router } from "express";
import authMiddleware from "../../middlewares/auth.middleware.js";
import {
  generateRecommendationsController,
  getRecommendationByIdController,
  getRecommendationsController,
  updateRecommendationStatusController,
} from "./recommendation.controller.js";

const router = Router();

router.use(authMiddleware);

/**
 * @swagger
 * /api/recommendations:
 *   get:
 *     tags: [Recommendations]
 *     security:
 *       - bearerAuth: []
 */
router.get("/", getRecommendationsController);

/**
 * @swagger
 * /api/recommendations/{id}:
 *   get:
 *     tags: [Recommendations]
 *     security:
 *       - bearerAuth: []
 */
router.get("/:id", getRecommendationByIdController);

/**
 * @swagger
 * /api/recommendations/generate:
 *   post:
 *     tags: [Recommendations]
 *     security:
 *       - bearerAuth: []
 */
router.post("/generate", generateRecommendationsController);

/**
 * @swagger
 * /api/recommendations/{id}/status:
 *   patch:
 *     tags: [Recommendations]
 *     security:
 *       - bearerAuth: []
 */
router.patch("/:id/status", updateRecommendationStatusController);

export default router;