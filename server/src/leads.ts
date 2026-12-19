
import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { leadSchema } from "./leadSchema.js";
import Lead from "./leadModel.js";
import { sendLeadConfirmation } from "./emailService.js";

const router = Router();

const leadLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many submissions. Please try again later.",
  },
});

router.post("/", leadLimiter, async (req, res) => {
  const result = leadSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Please check your submitted information.",
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  try {
    // Save lead in MongoDB first
    const lead = await Lead.create(result.data);

    // Send confirmation email
    let emailSent = false;

    try {
      await sendLeadConfirmation(
        result.data.email,
        result.data.name
      );
      emailSent = true;
    } catch (emailError) {
      console.error("Confirmation email failed:", emailError);
    }

    return res.status(201).json({
      success: true,
      message: "Your information has been submitted successfully.",
      leadId: lead._id,
      emailSent,
    });
  } catch (error) {
    console.error("Lead save error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save your information. Please try again.",
    });
  }
});

export default router;
