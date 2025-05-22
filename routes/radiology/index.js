import { Router } from "express";

import bill from "./bill.js";
import sample_collection from "./sample-collection.js";
import report from "./report.js";

const router = Router();


router.use('/', bill);
router.use('/sample-collection', sample_collection);
router.use('/report', report);



export default router;