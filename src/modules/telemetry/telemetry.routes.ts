
import { Router } from "express";
const router = Router();
router.get("/:vehicleId", (_req, res) => res.json([]));
export default router;
