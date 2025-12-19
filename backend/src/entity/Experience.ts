import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity()
export class Experience {
    @PrimaryGeneratedColumn()
    id!: number

    @Column()
    role!: string

    @Column()
    company!: string

    @Column()
    period!: string

    @Column("text")
    description!: string

    @Column()
    type!: "work" | "education"
}
