import { Router } from "express";


import medicine from "./medicine.js";
import bill from "./bill.js";
import purchase from "./purchase.js";

const router = Router();


router.use('/purchase', purchase)
router.use('/bill', bill)
// it should below
router.use(medicine)



export default router;