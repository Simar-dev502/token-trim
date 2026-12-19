
import { Router, type Request, type Response } from "express";
import { rateLimit } from "express-rate-limit";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import Report from "./reportModel.js";

const router = Router();

const reportSchema = z.object({
  currentMonthlyCost: z.number().finite().nonnegative(),
  optimizedMonthlyCost: z.number().finite().nonnegative(),
  monthlySavings: z.number().finite().nonnegative(),
  annualSavings: z.number().finite().nonnegative(),
  workloads: z
    .array(
      z.object({
        currentModel: z.string().min(1).max(100),
        recommendedModel: z.string().max(100).default(""),
        currentCost: z.number().finite().nonnegative(),
        optimizedCost: z.number().finite().nonnegative(),
        savings: z.number().finite().nonnegative(),
      })
    )
    .min(1)
    .max(20),
});

const createReportLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many reports created. Please try again later.",
  },
});

// Create a shareable report
router.post("/", createReportLimiter, async (req: Request, res: Response) => {
  const result = reportSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Invalid report information.",
      errors: result.error.issues,
    });
  }

  try {
    const shareId = randomUUID();

    const report = await Report.create({
      shareId,
      ...result.data,
      // Never expose original workload names or personal information.
      workloads: result.data.workloads.map((workload, index) => ({
        ...workload,
        label: `Workload ${index + 1}`,
      })),
    });

    return res.status(201).json({
      success: true,
      shareId: report.shareId,
    });
  } catch (error) {
    console.error("Report creation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create report. Please try again.",
    });
  }
});

// Get a public report using its share ID
router.get("/:shareId", async (req: Request, res: Response) => {
  try {
    const report = await Report.findOne({
      shareId: req.params.shareId,
    }).select(
      "-_id shareId currentMonthlyCost optimizedMonthlyCost monthlySavings annualSavings workloads createdAt"
    );

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found.",
      });
    }

    return res.status(200).json({
      success: true,
      report,
    });
  } catch (error) {
    console.error("Report retrieval error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve report.",
    });
  }
});

export default router;
