import "reflect-metadata"
import { AppDataSource } from "./data-source"
import { User } from "./entity/User"
import * as bcrypt from "bcryptjs"
import * as dotenv from "dotenv"

dotenv.config()


export async function seedDatabase() {
    const userRepository = AppDataSource.getRepository(User)

    // Check if admin exists
    const adminExists = await userRepository.findOne({ where: { username: "ksl34k" } })

    if (!adminExists) {
        const user = new User()
        user.username = "ksl34k"
        user.password = bcrypt.hashSync("Ko1MLnm3An7a7t", 15)
        await userRepository.save(user)
        console.log("Admin user created")
    } else {
        console.log("Admin user already exists")
    }
}

