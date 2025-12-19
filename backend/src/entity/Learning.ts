import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity()
export class Learning {
    @PrimaryGeneratedColumn()
    id!: number

    @Column()
    topic!: string

    @Column()
    description!: string
}
