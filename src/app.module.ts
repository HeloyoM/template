import { Module, Scope } from '@nestjs/common';
import { AuthModule } from '@template/common/auth/auth.module';
import { DatabaseModule } from './database/database.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { WeatherService } from './weather/weather.service';
import { WeatherController } from './weather/weather.controller';
import { WeatherModule } from './weather/weather.module';
import typeormCommon from './config/typeorm.common';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [typeormCommon],
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        const config = configService.get('typeormCommon');
        if (!config) {
          throw new Error('typeormCommon config not found');
        }
        return config;
      },
    }),

    AuthModule,


    DatabaseModule.register(Scope.REQUEST),


    WeatherModule,

  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
