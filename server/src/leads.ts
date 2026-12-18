
import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { leadSchema } from "./leadSchema.js";

const router = Router();

// Maximum 5 lead submissions per IP in 1 hour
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

router.post("/", leadLimiter, (req, res) => {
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

  // Temporary in-memory response.
  // Persistent database storage will be added separately.
  return res.status(201).json({
    success: true,
    message: "Lead information validated successfully.",
    lead: {
      name: result.data.name,
      email: result.data.email,
      company: result.data.company,
      message: result.data.message,
    },
  });
});

export default router;

