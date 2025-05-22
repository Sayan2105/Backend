import { Router } from "express";
import ambulance from './ambulance.js'
import assignAmbulance from './assign.js'

const router = Router();

router.use('/', ambulance)
router.use("/assign", assignAmbulance)


export default router