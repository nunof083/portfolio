import { Request, Response } from "express"
import { AppDataSource } from "../data-source"
import { Project } from "../entity/Project"

export class ProjectController {
    static listAll = async (req: Request, res: Response) => {
        const projectRepository = AppDataSource.getRepository(Project)
        const projects = await projectRepository.find()
        res.send(projects)
    }

    static getOne = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id)
        const projectRepository = AppDataSource.getRepository(Project)
        try {
            const project = await projectRepository.findOneOrFail({ where: { id } })
            res.send(project)
        } catch (error) {
            res.status(404).send("Project not found")
        }
    }

    static newProject = async (req: Request, res: Response) => {
        let { title, description, techStack, githubLink, demoLink, imageUrl } = req.body
        let project = new Project()
        project.title = title
        project.description = description
        project.techStack = techStack
        project.githubLink = githubLink
        project.demoLink = demoLink
        project.imageUrl = imageUrl

        const projectRepository = AppDataSource.getRepository(Project)
        try {
            await projectRepository.save(project)
        } catch (e) {
            res.status(409).send("Error creating project")
            return
        }
        res.status(201).send(project)
    }

    static editProject = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id)
        const { title, description, techStack, githubLink, demoLink, imageUrl } = req.body
        const projectRepository = AppDataSource.getRepository(Project)
        let project: Project | null;
        try {
            project = await projectRepository.findOneOrFail({ where: { id } })
        } catch (error) {
            res.status(404).send("Project not found")
            return
        }

        project.title = title
        project.description = description
        project.techStack = techStack
        project.githubLink = githubLink
        project.demoLink = demoLink
        project.imageUrl = imageUrl

        try {
            await projectRepository.save(project)
        } catch (e) {
            res.status(409).send("Error updating project")
            return
        }
        res.status(204).send()
    }

    static deleteProject = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id)
        const projectRepository = AppDataSource.getRepository(Project)
        let project: Project | null;
        try {
            project = await projectRepository.findOneOrFail({ where: { id } })
        } catch (error) {
            res.status(404).send("Project not found")
            return
        }
        await projectRepository.remove(project)
        res.status(204).send()
    }
}
