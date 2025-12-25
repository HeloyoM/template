import { MaxLength, MinLength } from "class-validator";
import { BaseEntity, Column, Entity, OneToMany, PrimaryColumn } from "typeorm";
import { RefreshSession } from "./refreshSession.entity";

@Entity()
export class User extends BaseEntity {

    @PrimaryColumn({ name: "id", length: 150, nullable: false })
    @MinLength(1)
    @MaxLength(150)
    id: string

    @Column({ name: "email", length: 150, nullable: false, unique: true })
    @MinLength(1)
    @MaxLength(150)
    email: string

    @Column({ name: "first_name", length: 150, nullable: true })
    @MinLength(1)
    @MaxLength(100)
    firstName: string

    @Column({ name: "last_name", length: 150, nullable: true })
    @MinLength(1)
    @MaxLength(150)
    lastName: string

    @Column({ name: "img", length: 200, nullable: true })
    @MinLength(1)
    @MaxLength(200)
    imgSrc: string

    @Column({ name: "mobile", length: 200, nullable: true })
    @MinLength(1)
    @MaxLength(200)
    mobile: string

    @Column({ name: 'active', nullable: false })
    active: boolean;

    @Column({ name: 'password', nullable: false })
    password: string;

    @OneToMany(() => RefreshSession, refreshSession => refreshSession.user)
    sessions: RefreshSession[]

}
