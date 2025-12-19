import { Request, Response } from "express"
import { AppDataSource } from "../data-source"
import { Skill } from "../entity/Skill"

export class SkillController {
    static listAll = async (req: Request, res: Response) => {
        const skillRepository = AppDataSource.getRepository(Skill)
        const skills = await skillRepository.find()
        res.send(skills)
    }

    static getOne = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id)
        const skillRepository = AppDataSource.getRepository(Skill)
        try {
            const skill = await skillRepository.findOneOrFail({ where: { id } })
            res.send(skill)
        } catch (error) {
            res.status(404).send("Skill not found")
        }
    }

    static newSkill = async (req: Request, res: Response) => {
        let { name, category, icon } = req.body
        let skill = new Skill()
        skill.name = name
        skill.category = category
        skill.icon = icon

        const skillRepository = AppDataSource.getRepository(Skill)
        try {
            await skillRepository.save(skill)
        } catch (e) {
            res.status(409).send("Error creating skill")
            return
        }
        res.status(201).send(skill)
    }

    static editSkill = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id)
        const { name, category, icon } = req.body
        const skillRepository = AppDataSource.getRepository(Skill)
        let skill: Skill | null;
        try {
            skill = await skillRepository.findOneOrFail({ where: { id } })
        } catch (error) {
            res.status(404).send("Skill not found")
            return
        }

        skill.name = name
        skill.category = category
        skill.icon = icon

        try {
            await skillRepository.save(skill)
        } catch (e) {
            res.status(409).send("Error updating skill")
            return
        }
        res.status(204).send()
    }

    static deleteSkill = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id)
        const skillRepository = AppDataSource.getRepository(Skill)
        let skill: Skill | null;
        try {
            skill = await skillRepository.findOneOrFail({ where: { id } })
        } catch (error) {
            res.status(404).send("Skill not found")
            return
        }
        await skillRepository.remove(skill)
        res.status(204).send()
    }
}
