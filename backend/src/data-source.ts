import "reflect-metadata"
import { DataSource } from "typeorm"
import { User } from "./entity/User"
import { Skill } from "./entity/Skill"
import { Learning } from "./entity/Learning"
import { Experience } from "./entity/Experience"
import { Project } from "./entity/Project"
import * as dotenv from "dotenv"

dotenv.config()

export const AppDataSource = new DataSource({
    type: "mariadb",
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "3306"),
    username: process.env.DB_USERNAME || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_DATABASE || "portfolio",
    synchronize: true, // Don't use this in production
    logging: false,
    entities: [User, Skill, Learning, Experience, Project],
    migrations: [],
    subscribers: [],
})
