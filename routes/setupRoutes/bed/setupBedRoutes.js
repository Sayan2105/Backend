import { Router } from "express";

import bedFloorRoutes from "./bed-floor.js";
import bedGroupRoutes from "./bed-group.js";
import bedRoutes from "./bed.js";

const router = Router();


router.use('/bed', bedRoutes);
router.use("/floor", bedFloorRoutes);
router.use("/group", bedGroupRoutes);



export default router;