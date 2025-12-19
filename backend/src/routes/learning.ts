import { Router } from "express"
import { LearningController } from "../controllers/LearningController"
import { checkJwt } from "../middleware/checkJwt"

const router = Router()

router.get("/", LearningController.listAll)
router.get("/:id", LearningController.getOne)
router.post("/", [checkJwt], LearningController.newLearning)
router.patch("/:id", [checkJwt], LearningController.editLearning)
router.delete("/:id", [checkJwt], LearningController.deleteLearning)

export default router
