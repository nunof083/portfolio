import "reflect-metadata"
import express from "express"
import cors from "cors"
import * as dotenv from "dotenv"
import { AppDataSource } from "./data-source"
import authRoutes from "./routes/auth"
import skillRoutes from "./routes/skills"
import learningRoutes from "./routes/learning"
import experienceRoutes from "./routes/experience"
import projectRoutes from "./routes/projects"
import cvRoutes from "./routes/cv"
import { seedDatabase } from "./seed"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

// Routes
app.use("/auth", authRoutes)
app.use("/api/skills", skillRoutes)
app.use("/api/learning", learningRoutes)
app.use("/api/experience", experienceRoutes)
app.use("/api/projects", projectRoutes)
app.use("/api/cv", cvRoutes)

AppDataSource.initialize().then(async () => {
    console.log("Database connected")
    seedDatabase()
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`)
    })
}).catch(error => console.log(error))
