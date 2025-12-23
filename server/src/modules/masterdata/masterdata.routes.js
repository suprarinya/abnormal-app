import { Router } from "express";
import { getSections, getProducts, getProcessTemplates } from "./masterdata.service.js";

export const masterdataRouter = Router();

masterdataRouter.get("/sections", (req, res) => res.json(getSections()));
masterdataRouter.get("/products", (req, res) => {
  const { section } = req.query;
  res.json(getProducts(String(section || "")));
});
masterdataRouter.get("/process-templates", (req, res) => {
  const { product } = req.query;
  res.json(getProcessTemplates(String(product || "")));
});
