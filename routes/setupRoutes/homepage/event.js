import { Router } from "express";
import { createHomepageEvent, getHomepageEvents, updateHomepageEvent, deleteHomepageEvent } from "../../../Controller/setups/hompage/event.js";

const router = Router();

router.route("/")
    .post(createHomepageEvent)
    .get(getHomepageEvents)

router.route("/:id")
    .put(updateHomepageEvent)
    .delete(deleteHomepageEvent)

export default router;
