import express from "express";

import {
  createLead,
  getLeads,
  getLeadById,
  updateLead,
  deleteLead,
  addFollowUp,
  convertLead,
  getLeadStats,
} from "../controllers/leadController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router
  .route("/")
  .post(protect, createLead)
  .get(protect, getLeads);

router.route("/stats").get(protect, getLeadStats);

router.route("/:id").get(protect, getLeadById);

router.route("/:id").put(protect, updateLead);

router.route("/:id").delete(protect, deleteLead);

router.route("/:id/follow-up").post(protect, addFollowUp);

router.route("/:id/convert").put(protect, convertLead);

export default router;