import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../models/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import * as UUID from 'uuid';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
    ) { }

    async getAllUsers(): Promise<User[]> {
        return await this.userRepository.find({ select: ['id', 'active'] });
    }

    async getUserByEmail(email: string): Promise<User> {

        let user: User | null = await this.userRepository.findOne({
            where: { email },
            select: ['id', 'active', 'password', 'firstName', 'lastName', 'imgSrc', 'mobile']
        });
        // if (!user) throw new NotFoundException('User is not found');

        return user as User;
    }


    async createUser(createUserDto: CreateUserDto) {
        let newUser = new User();

        newUser.id = UUID.v6();
        newUser.email = createUserDto.email;
        newUser.firstName = '';
        newUser.lastName = '';
        newUser.mobile = '';
        newUser.imgSrc = '';
        newUser.password = await bcrypt.hash(createUserDto.password, 12);
        newUser.active = true;
        
        await this.userRepository.save(newUser);
        return true;
    }

    async removeUser(id: string) {
        let user: User = await this.getUserByEmail(id);

        return await this.userRepository.remove(user);
    }

    async updateUser(id: string, updateUserDto: UpdateUserDto) {
        let user: User = await this.getUserByEmail(id);

        user.password = updateUserDto.password; // user can change only password

        return await this.userRepository.save(user);
    }

}
