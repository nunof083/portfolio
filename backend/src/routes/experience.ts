import { Router } from "express"
import { ExperienceController } from "../controllers/ExperienceController"
import { checkJwt } from "../middleware/checkJwt"

const router = Router()

router.get("/", ExperienceController.listAll)
router.get("/:id", ExperienceController.getOne)
router.post("/", [checkJwt], ExperienceController.newExperience)
router.patch("/:id", [checkJwt], ExperienceController.editExperience)
router.delete("/:id", [checkJwt], ExperienceController.deleteExperience)

export default router
