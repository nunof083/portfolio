import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity()
export class Project {
    @PrimaryGeneratedColumn()
    id!: number

    @Column()
    title!: string

    @Column("text")
    description!: string

    @Column("simple-array")
    techStack!: string[]

    @Column({ nullable: true })
    githubLink!: string

    @Column({ nullable: true })
    demoLink!: string

    @Column({ nullable: true })
    imageUrl!: string
}
