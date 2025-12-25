import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { catchError, firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';

@Injectable()
export class WeatherService {
    constructor(private readonly httpService: HttpService) { }


    async getWeather(city: string) {
        const apiKey = '1d219ebaeb27a5ec0817fbac0268001f';
        const { data } = await firstValueFrom(
            this.httpService.get<any[]>(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`).pipe(
                catchError((error: AxiosError) => {
                    throw 'An error happened!';
                }),
            ),
        );
        return data;
    }
}
