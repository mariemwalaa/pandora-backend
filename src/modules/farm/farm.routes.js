import { Router } from "express";
import authMiddleware from "../../middlewares/auth.middleware.js";
import { setupFarmInfo, saveFarmInfo, getFarmInfo } from "./farm.controller.js";

const router = Router();

router.use(authMiddleware);

/**
 * @swagger
 * /api/farm:
 *   post:
 *     tags: [Farm]
 *     security:
 *       - bearerAuth: []
 */
router.post("/", setupFarmInfo);

/**
 * @swagger
 * /api/farm:
 *   patch:
 *     tags: [Farm]
 *     security:
 *       - bearerAuth: []
 */
router.patch("/", saveFarmInfo);

/**
 * @swagger
 * /api/farm:
 *   get:
 *     tags: [Farm]
 *     security:
 *       - bearerAuth: []
 */
router.get("/", getFarmInfo);

export default router;