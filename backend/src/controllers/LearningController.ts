import { Request, Response } from "express"
import { AppDataSource } from "../data-source"
import { Learning } from "../entity/Learning"

export class LearningController {
    static listAll = async (req: Request, res: Response) => {
        const learningRepository = AppDataSource.getRepository(Learning)
        const learnings = await learningRepository.find()
        res.send(learnings)
    }

    static getOne = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id)
        const learningRepository = AppDataSource.getRepository(Learning)
        try {
            const learning = await learningRepository.findOneOrFail({ where: { id } })
            res.send(learning)
        } catch (error) {
            res.status(404).send("Learning item not found")
        }
    }

    static newLearning = async (req: Request, res: Response) => {
        let { topic, description } = req.body
        let learning = new Learning()
        learning.topic = topic
        learning.description = description

        const learningRepository = AppDataSource.getRepository(Learning)
        try {
            await learningRepository.save(learning)
        } catch (e) {
            res.status(409).send("Error creating learning item")
            return
        }
        res.status(201).send(learning)
    }

    static editLearning = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id)
        const { topic, description } = req.body
        const learningRepository = AppDataSource.getRepository(Learning)
        let learning: Learning | null;
        try {
            learning = await learningRepository.findOneOrFail({ where: { id } })
        } catch (error) {
            res.status(404).send("Learning item not found")
            return
        }

        learning.topic = topic
        learning.description = description

        try {
            await learningRepository.save(learning)
        } catch (e) {
            res.status(409).send("Error updating learning item")
            return
        }
        res.status(204).send()
    }

    static deleteLearning = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id)
        const learningRepository = AppDataSource.getRepository(Learning)
        let learning: Learning | null;
        try {
            learning = await learningRepository.findOneOrFail({ where: { id } })
        } catch (error) {
            res.status(404).send("Learning item not found")
            return
        }
        await learningRepository.remove(learning)
        res.status(204).send()
    }
}
