import { Router } from "express";
import { getSetupPatients } from "../../../Controller/setups/patients.js";


const router = Router()

router.get('/', getSetupPatients)



export default router