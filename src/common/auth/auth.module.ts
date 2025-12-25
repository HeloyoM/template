import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './models/user.entity';
import { RefreshSession } from './models/refreshSession.entity';
import { UserService } from './user/user.service';
import { UserController } from './user/user.controller';

@Module({
    imports: [
        PassportModule,
        JwtModule.register({
            global: true,
            secret: 'secret',
            signOptions: { expiresIn: '900000s' },
        }),

        TypeOrmModule.forFeature([
            User,
            RefreshSession,
        ]),
    ],
    controllers: [AuthController, UserController],
    providers: [AuthService, UserService],
    exports: [AuthService]
})
export class AuthModule { }
