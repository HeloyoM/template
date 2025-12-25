import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common'
import { UserService } from "./user.service";
import { ApiTags } from '@nestjs/swagger';
import { User } from '../models/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';

@ApiTags('User')
@Controller('/users')
export class UserController {
    constructor(
        private userService: UserService
    ) { }


    @Get()
    async getUsers(): Promise<User[]> {
        return await this.userService.getAllUsers()
    }


    @Get(':email')
    async getUser(@Param('email') email: string): Promise<User> {
        return await this.userService.getUserByEmail(email)
    }


    @Post()
    async createUser(@Body() createUserDto: CreateUserDto) {
        return await this.userService.createUser(createUserDto)
    }


    @Delete(':id')
    async removeUser(@Param('id') id: string) {
        return await this.userService.removeUser(id)
    }

    @Put(':id')
    async updateUser(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
        return await this.userService.updateUser(id, updateUserDto)
    }
}