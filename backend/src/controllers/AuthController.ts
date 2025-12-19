import { Request, Response } from "express"
import { AppDataSource } from "../data-source"
import { User } from "../entity/User"
import * as bcrypt from "bcryptjs"
import * as jwt from "jsonwebtoken"

export class AuthController {
    static login = async (req: Request, res: Response) => {
        const { username, password } = req.body
        if (!(username && password)) {
            res.status(400).send()
            return;
        }

        const userRepository = AppDataSource.getRepository(User)
        let user: User | null;

        try {
            user = await userRepository.findOneOrFail({ where: { username } })
        } catch (error) {
            res.status(401).send()
            return;
        }

        if (!user.password.startsWith("$2a$")) {
            // Handle plain text password (temporary for initial setup if needed, but better to seed properly)
            // For now assuming all passwords in DB are hashed.
            // If you need to seed an initial user, we should do that in a seed script.
        }

        if (!bcrypt.compareSync(password, user.password)) {
            res.status(401).send()
            return;
        }

        const token = jwt.sign(
            { userId: user.id, username: user.username },
            process.env.JWT_SECRET || "secret",
            { expiresIn: "1h" }
        )

        res.send({ token })
    }
}
