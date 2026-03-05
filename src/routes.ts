import { Router } from "express";
import vehicleRoutes from "./modules/vehicle/vehicle.routes";
import telemetryRoutes from "./modules/telemetry/telemetry.routes";

const router = Router();

router.use("/vehicles", vehicleRoutes);
router.use("/telemetry", telemetryRoutes);

export default router;