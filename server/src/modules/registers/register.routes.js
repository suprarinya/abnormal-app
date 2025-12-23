import { Router } from "express";
import { z } from "zod";
import {
  listRegisters,
  getRegister,
  createRegister,
  deleteRegister,
  clearRegisters,
} from "./registers.service.js";

export const registersRouter = Router();

const ColumnSchema = z.object({
  status: z.enum(["NORMAL", "ABNORMAL", "-"]).default("NORMAL"),
  subProcessName: z.string().optional(),
  machineNo: z.string().optional(),
  abnormalType: z.array(z.enum(["Safety", "Quality", "Other"])).optional(),
  abnormalPoint: z.string().optional(),
  progressResult: z.string().optional(),
  picSection: z.string().optional(),
});

const ProcessRowSchema = z.object({
  processName: z.string(),
  columns: z.object({
    man: ColumnSchema,
    material: ColumnSchema,
    machine: ColumnSchema,
    method: ColumnSchema,
    jigTool: ColumnSchema,
    other: ColumnSchema,
  }),
});

const RegisterSchema = z.object({
  date: z.string(),          // "YYYY-MM-DD"
  section: z.string(),
  product: z.string(),
  registerNo: z.string().optional(),
  processes: z.array(ProcessRowSchema).default([]),
});

registersRouter.get("/", (req, res) => res.json(listRegisters()));

registersRouter.get("/:id", (req, res) => {
  const item = getRegister(req.params.id);
  if (!item) return res.status(404).json({ ok: false, message: "Not found" });
  res.json(item);
});

registersRouter.post("/", (req, res) => {
  const parsed = RegisterSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ ok: false, errors: parsed.error.flatten() });

  const created = createRegister(parsed.data);
  res.json({ ok: true, data: created });
});

registersRouter.delete("/:id", (req, res) => {
  const ok = deleteRegister(req.params.id);
  res.json({ ok });
});

registersRouter.delete("/", (req, res) => {
  clearRegisters();
  res.json({ ok: true });
});
