import { Module, Scope } from '@nestjs/common';
import { AppController } from '@template/app.controller';
import { AppService } from '@template/app.service';
import { AuthService } from '@template/common/auth/auth.service';
import { AuthController } from '@template/common/auth/auth.controller';
import { AuthModule } from '@template/common/auth/auth.module';
import { DatabaseService } from './database/database.service';
import { DatabaseModule } from './database/database.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '@template/common/auth/models/user.entity';
import { JwtStrategy } from '@template/common/auth/jwt/jwt.strategy';
import { LocalStrategy } from '@template/common/auth/local/local.strategy';
import { RefreshSession } from './common/auth/models/refreshSession.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '12345678',
      database: 'template',
      entities: [User, RefreshSession],
      synchronize: true, // for development
    }),

    AuthModule,


    DatabaseModule.register(Scope.REQUEST),

  ],
  controllers: [AppController, AuthController],
  providers: [
    AppService,
    AuthService,
    DatabaseService,
    LocalStrategy,
    JwtStrategy,
  ],
})
export class AppModule { }
