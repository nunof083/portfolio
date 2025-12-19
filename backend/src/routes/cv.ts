import { Router, Request, Response } from "express"
import { checkJwt } from "../middleware/checkJwt"
import multer from "multer"
import path from "path"
import fs from "fs"

const router = Router()

// Configure multer storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // We want to save to the frontend public/assets directory if possible, or serve static files from backend
        // For simplicity, let's save to a 'uploads' folder in backend and serve it statically, 
        // OR save directly to frontend public folder if we are in a monorepo structure.
        // Given the structure:
        // /home/nf083/Documents/vscodefiles/portfolio/backend
        // /home/nf083/Documents/vscodefiles/portfolio/frontend/nuno-portfolio/public
        // Let's try to save to frontend public folder for direct access

        const uploadPath = path.join(__dirname, "../../../frontend/nuno-portfolio/public")

        // Ensure directory exists
        if (!fs.existsSync(uploadPath)) {
            // Fallback to local uploads if frontend path not found (e.g. different deployment)
            const localPath = path.join(__dirname, "../../uploads")
            if (!fs.existsSync(localPath)) {
                fs.mkdirSync(localPath, { recursive: true })
            }
            cb(null, localPath)
        } else {
            cb(null, uploadPath)
        }
    },
    filename: (req, file, cb) => {
        // Force filename to be cv.pdf or keep original? 
        // User requested "Nuno_Almeida_Ferreira_CV.pdf" in frontend.
        // Let's use a standard name or the one provided.
        cb(null, "cv.pdf")
    }
})

const upload = multer({ storage })

router.post("/", [checkJwt, upload.single("cv")], (req: Request, res: Response) => {
    if (!req.file) {
        res.status(400).send("No file uploaded")
        return
    }
    res.send({ message: "CV uploaded successfully", filename: req.file.filename })
})

export default router
