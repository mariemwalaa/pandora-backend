import { Router } from "express";
import authMiddleware from "../../middlewares/auth.middleware.js";
import upload from "../../middlewares/upload.middleware.js";
import {
  getMyProfile,
  updateMyProfile,
  updateMyLanguage,
  updateMyNotifications,
  updateMyPassword,
  updateMyProfileImage,
} from "./profile.controller.js";

const router = Router();

router.use(authMiddleware);

/**
 * @swagger
 * /api/profile:
 *   get:
 *     tags: [Profile]
 *     security:
 *       - bearerAuth: []
 */
router.get("/", getMyProfile);

/**
 * @swagger
 * /api/profile:
 *   patch:
 *     tags: [Profile]
 *     security:
 *       - bearerAuth: []
 */
router.patch("/", updateMyProfile);

/**
 * @swagger
 * /api/profile/language:
 *   patch:
 *     tags: [Profile]
 *     security:
 *       - bearerAuth: []
 */
router.patch("/language", updateMyLanguage);

/**
 * @swagger
 * /api/profile/notifications:
 *   patch:
 *     tags: [Profile]
 *     security:
 *       - bearerAuth: []
 */
router.patch("/notifications", updateMyNotifications);

/**
 * @swagger
 * /api/profile/password:
 *   patch:
 *     tags: [Profile]
 *     security:
 *       - bearerAuth: []
 */
router.patch("/password", updateMyPassword);

/**
 * @swagger
 * /api/profile/image:
 *   patch:
 *     tags: [Profile]
 *     security:
 *       - bearerAuth: []
 */
router.patch("/image", upload.single("image"), updateMyProfileImage);

export default router;