import { Router } from "express"
import { ProjectController } from "../controllers/ProjectController"
import { checkJwt } from "../middleware/checkJwt"

const router = Router()

router.get("/", ProjectController.listAll)
router.get("/:id", ProjectController.getOne)
router.post("/", [checkJwt], ProjectController.newProject)
router.patch("/:id", [checkJwt], ProjectController.editProject)
router.delete("/:id", [checkJwt], ProjectController.deleteProject)

export default router
