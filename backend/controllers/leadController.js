import mongoose from "mongoose";
import Lead from "../models/Lead.js";

const createLead = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      company,
      status,
      source,
      notes,
      followUpDate,
    } = req.body;

    if (!name || !email || !phone) {
      res.status(400);
      throw new Error("Name, email and phone are required");
    }

    const existingLead = await Lead.findOne({
      email,
      createdBy: req.user._id,
    });

    if (existingLead) {
      res.status(400);
      throw new Error("Lead already exists");
    }

    const lead = await Lead.create({
      name,
      email,
      phone,
      company,
      status,
      source,
      notes,
      followUpDate,
      createdBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Lead created successfully",
      lead,
    });

  } catch (error) {
    res.status(res.statusCode || 500);
    throw new Error(error.message);
  }
};

const getLeads = async (req, res) => {
  try {
    const pageSize = 10;

    const page = Number(req.query.page) || 1;

    const keyword = req.query.search
      ? {
          $or: [
            {
              name: {
                $regex: req.query.search,
                $options: "i",
              },
            },
            {
              email: {
                $regex: req.query.search,
                $options: "i",
              },
            },
            {
              company: {
                $regex: req.query.search,
                $options: "i",
              },
            },
          ],
        }
      : {};

    const statusFilter = req.query.status
      ? { status: req.query.status }
      : {};

    const query = {
      createdBy: req.user._id,
      ...keyword,
      ...statusFilter,
    };

    const count = await Lead.countDocuments(query);

    const leads = await Lead.find(query)
      .sort({ createdAt: -1 })
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.status(200).json({
      success: true,
      leads,
      page,
      pages: Math.ceil(count / pageSize),
      totalLeads: count,
    });

  } catch (error) {
    res.status(500);
    throw new Error(error.message);
  }
};

const getLeadById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(400);
      throw new Error("Invalid lead ID");
    }

    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      res.status(404);
      throw new Error("Lead not found");
    }

    if (lead.createdBy.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error("Not authorized");
    }

    res.status(200).json({
      success: true,
      lead,
    });

  } catch (error) {
    res.status(res.statusCode || 500);
    throw new Error(error.message);
  }
};

const updateLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      res.status(404);
      throw new Error("Lead not found");
    }

    if (lead.createdBy.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error("Not authorized");
    }

    const fields = [
      "name",
      "email",
      "phone",
      "company",
      "status",
      "source",
      "notes",
      "followUpDate",
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        lead[field] = req.body[field];
      }
    });

    if (
      req.body.status === "Converted" &&
      !lead.converted
    ) {
      lead.converted = true;
      lead.convertedAt = new Date();
    }

    const updatedLead = await lead.save();

    res.status(200).json({
      success: true,
      message: "Lead updated successfully",
      lead: updatedLead,
    });

  } catch (error) {
    res.status(res.statusCode || 500);
    throw new Error(error.message);
  }
};

const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      res.status(404);
      throw new Error("Lead not found");
    }

    if (lead.createdBy.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error("Not authorized");
    }

    await lead.deleteOne();

    res.status(200).json({
      success: true,
      message: "Lead deleted successfully",
    });

  } catch (error) {
    res.status(res.statusCode || 500);
    throw new Error(error.message);
  }
};

const addFollowUp = async (req, res) => {
  try {
    const { note, followUpDate } = req.body;

    if (!note) {
      res.status(400);
      throw new Error("Follow-up note is required");
    }

    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      res.status(404);
      throw new Error("Lead not found");
    }

    lead.followUpHistory.push({
      note,
      followUpDate,
    });

    if (followUpDate) {
      lead.followUpDate = followUpDate;
    }

    lead.status = "Follow-up";

    await lead.save();

    res.status(200).json({
      success: true,
      message: "Follow-up added successfully",
      lead,
    });

  } catch (error) {
    res.status(res.statusCode || 500);
    throw new Error(error.message);
  }
};

const convertLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      res.status(404);
      throw new Error("Lead not found");
    }

    lead.status = "Converted";
    lead.converted = true;
    lead.convertedAt = new Date();

    await lead.save();

    res.status(200).json({
      success: true,
      message: "Lead converted successfully",
      lead,
    });

  } catch (error) {
    res.status(res.statusCode || 500);
    throw new Error(error.message);
  }
};

const getLeadStats = async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments({
      createdBy: req.user._id,
    });

    const convertedLeads = await Lead.countDocuments({
      createdBy: req.user._id,
      converted: true,
    });

    const newLeads = await Lead.countDocuments({
      createdBy: req.user._id,
      status: "New",
    });

    const followUps = await Lead.countDocuments({
      createdBy: req.user._id,
      status: "Follow-up",
    });

    const contactedLeads = await Lead.countDocuments({
      createdBy: req.user._id,
      status: "Contacted",
    });

    const conversionRate =
      totalLeads > 0
        ? ((convertedLeads / totalLeads) * 100).toFixed(2)
        : 0;

    res.status(200).json({
      success: true,
      stats: {
        totalLeads,
        convertedLeads,
        newLeads,
        followUps,
        contactedLeads,
        conversionRate,
      },
    });

  } catch (error) {
    res.status(500);
    throw new Error(error.message);
  }
};

export {
  createLead,
  getLeads,
  getLeadById,
  updateLead,
  deleteLead,
  addFollowUp,
  convertLead,
  getLeadStats,
};
