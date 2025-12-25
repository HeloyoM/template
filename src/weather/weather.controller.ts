import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { WeatherService } from './weather.service';
import { JwtAuthGuard } from '@template/common/auth/jwt/jwt-guard.guard';

@ApiTags('Weather')
@Controller('/weather')
export class WeatherController {
    constructor(
        private weatherService: WeatherService
    ) { }

    @Get(':city')
    async getWeatherByCityName(@Param('city') city: string): Promise<any> {
        return await this.weatherService.getWeather(city)
    }
}
