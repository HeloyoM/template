import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { LoginDto } from './dto/login.dto';
import { AceessTokenPayload } from './models/token.model';
import { LoginResultDto } from './dto/loginResult.dto';
import { RefreshSession } from './models/refreshSession.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserService } from './user/user.service';

@Injectable()
export class AuthService {
    constructor(
        private userService: UserService,
        private readonly jwtService: JwtService,
    ) { }


    async validateUser(email: string, pass: string): Promise<any> {
        const user = await this.userService.getUserByEmail(email);
        console.log({ user })
        if (user && await bcrypt.compare(pass, user.password)) {
            const { password, ...result } = user;
            return result;
        }
        return null;
    }

    async logout(user_id: string) {
        // await this.authDatabaseAccess.remove(user_id)
    }

    async login(user: any, loginPayload: LoginDto) {
        const payload = { sub: user.id }

        const token = await this.generateAccessToken(payload)

        return new LoginResultDto(token)
    }


    async generateAccessToken(payload: AceessTokenPayload): Promise<string> {
        const token = await this.jwtService.signAsync(payload, { expiresIn: '900000s' })

        if (token)
            await this.updateUsersSession(token)

        return token
    }


    async updateUsersSession(token: string) {
        const decoded = this.jwtService.decode(token)

        // const session: IUserSession = {
        //     expires_at: decoded.exp,
        //     session_id: token,
        //     user_id: decoded.sub
        // }

        // await this.authDatabaseAccess.save(session)
    }


    // async refreshSession(userId: any, token: string) {
    //     const session = new RefreshSession();

    //     const decodeToken: any = this.jwtService.decode(token);

    //     session.user = userId;
    //     session.refreshToken = token;
    //     session.expiresIn = decodeToken.exp;
    //     session.createdAt = decodeToken.iat;

    //     return await this.sessionRepository.save(session);
    // }
}
