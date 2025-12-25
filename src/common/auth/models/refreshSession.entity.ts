import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, Index, Unique, BaseEntity } from 'typeorm'
import { User } from './user.entity';

@Entity()
@Index(['refreshToken'])
@Unique('refreshToken', ['refreshToken'])
export class RefreshSession extends BaseEntity {

    @PrimaryGeneratedColumn()
    id: number

    @ManyToOne(() => User, user => user.sessions)
    @Column({ name: 'user_id', type: "varchar" })
    user: User

    @Column()
    refreshToken: string

    @Column()
    expiresIn: number

    @Column()
    createdAt: number

}