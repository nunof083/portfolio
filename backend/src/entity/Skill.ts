import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity()
export class Skill {
    @PrimaryGeneratedColumn()
    id!: number

    @Column()
    name!: string

    @Column()
    category!: string // e.g., "Frontend", "Backend", "DevOps"

    @Column({ nullable: true })
    icon!: string // React Icon name
}
