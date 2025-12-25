import { Module } from '@nestjs/common';
import { WeatherService } from './weather.service';
import { WeatherController } from './weather.controller';
import { HttpModule } from '@nestjs/axios';

@Module({
    controllers: [WeatherController],
    imports: [
        HttpModule.register({
            timeout: 5000, // optional, in ms
            maxRedirects: 5, // optional
        }),
    ],
    providers: [WeatherService]
})
export class WeatherModule { }
