import { Router } from "express";
import {
  deleteNotificationController,
  getNotificationsController,
  getUnreadNotificationsCountController,
  markAllNotificationsAsReadController,
  markNotificationAsReadController,
  resolveNotificationController,
} from "./notification.controller.js";
import authMiddleware from "../../middlewares/auth.middleware.js";

const router = Router();

router.use(authMiddleware);

/**
 * @swagger
 * /api/notifications:
 *   get:
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 */
router.get("/", getNotificationsController);

/**
 * @swagger
 * /api/notifications/unread-count:
 *   get:
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 */
router.get("/unread-count", getUnreadNotificationsCountController);

/**
 * @swagger
 * /api/notifications/read-all:
 *   patch:
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 */
router.patch("/read-all", markAllNotificationsAsReadController);

/**
 * @swagger
 * /api/notifications/{id}/read:
 *   patch:
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 */
router.patch("/:id/read", markNotificationAsReadController);

/**
 * @swagger
 * /api/notifications/{id}/resolve:
 *   patch:
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 */
router.patch("/:id/resolve", resolveNotificationController);

/**
 * @swagger
 * /api/notifications/{id}:
 *   delete:
 *     tags: [Notifications]
 *     security:
 *       - bearerAuth: []
 */
router.delete("/:id", deleteNotificationController);

export default router;