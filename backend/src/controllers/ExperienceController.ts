import { Request, Response } from "express"
import { AppDataSource } from "../data-source"
import { Experience } from "../entity/Experience"

export class ExperienceController {
    static listAll = async (req: Request, res: Response) => {
        const experienceRepository = AppDataSource.getRepository(Experience)
        const experiences = await experienceRepository.find()
        res.send(experiences)
    }

    static getOne = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id)
        const experienceRepository = AppDataSource.getRepository(Experience)
        try {
            const experience = await experienceRepository.findOneOrFail({ where: { id } })
            res.send(experience)
        } catch (error) {
            res.status(404).send("Experience not found")
        }
    }

    static newExperience = async (req: Request, res: Response) => {
        let { role, company, period, description, type } = req.body
        let experience = new Experience()
        experience.role = role
        experience.company = company
        experience.period = period
        experience.description = description
        experience.type = type

        const experienceRepository = AppDataSource.getRepository(Experience)
        try {
            await experienceRepository.save(experience)
        } catch (e) {
            res.status(409).send("Error creating experience")
            return
        }
        res.status(201).send(experience)
    }

    static editExperience = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id)
        const { role, company, period, description, type } = req.body
        const experienceRepository = AppDataSource.getRepository(Experience)
        let experience: Experience | null;
        try {
            experience = await experienceRepository.findOneOrFail({ where: { id } })
        } catch (error) {
            res.status(404).send("Experience not found")
            return
        }

        experience.role = role
        experience.company = company
        experience.period = period
        experience.description = description
        experience.type = type

        try {
            await experienceRepository.save(experience)
        } catch (e) {
            res.status(409).send("Error updating experience")
            return
        }
        res.status(204).send()
    }

    static deleteExperience = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id)
        const experienceRepository = AppDataSource.getRepository(Experience)
        let experience: Experience | null;
        try {
            experience = await experienceRepository.findOneOrFail({ where: { id } })
        } catch (error) {
            res.status(404).send("Experience not found")
            return
        }
        await experienceRepository.remove(experience)
        res.status(204).send()
    }
}
