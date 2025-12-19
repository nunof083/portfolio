import { Router } from "express"
import { SkillController } from "../controllers/SkillController"
import { checkJwt } from "../middleware/checkJwt"

const router = Router()

router.get("/", SkillController.listAll)
router.get("/:id", SkillController.getOne)
router.post("/", [checkJwt], SkillController.newSkill)
router.patch("/:id", [checkJwt], SkillController.editSkill)
router.delete("/:id", [checkJwt], SkillController.deleteSkill)

export default router
