import { Router } from "express";

import component from "./component.js";
import donation from "./donation.js";
import donor from "./donor.js";
import issueBlood from "./issue-blood.js";
import issue_component from "./issue-component.js";

const router = Router();




router.use('/donor', donor);
router.use('/donation', donation);
router.use('/issue-blood', issueBlood);
router.use('/component', component);
router.use('/issue-component', issue_component);







export default router;