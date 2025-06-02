import { Router } from "express";
import { createAnnualCalendar, getAllAnnualCalendar, updateAnnualCalendar, deleteAnnualCalendar } from "../../../Controller/setups/hompage/annualCalendar.js";

const router = Router();


router.route("/")
    .post(createAnnualCalendar)
    .get(getAllAnnualCalendar);

router.route("/:id")
    .put(updateAnnualCalendar)
    .delete(deleteAnnualCalendar);



export default router;