import express from "express";
import cors from "cors";

import { masterdataRouter } from "./modules/masterdata/masterdata.routes.js";
import { registersRouter } from "./modules/registers/register.routes.js";

const app = express();

// Allow Angular dev server
app.use(cors({ origin: ["http://localhost:4200"], credentials: true }));
app.use(express.json());

app.get("/health", (req, res) => res.json({ ok: true }));

app.use("/api", masterdataRouter);
app.use("/api/registers", registersRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
