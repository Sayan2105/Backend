import { Router } from "express";
import { getSetupPatients } from "../../../Controller/setups/patients.js";
import { authorizedRole } from "../../../middlewares/AuthorizationMiddlware.js";

const router = Router()


router.get('/', authorizedRole('admin'), getSetupPatients)



export default router