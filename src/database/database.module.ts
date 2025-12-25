import { Module, Scope } from '@nestjs/common';

@Module({})
export class DatabaseModule {

    static register(scopeType: Scope) {
        return {
            module: DatabaseModule,
            imports: [],
            providers: [],
            exports: [],
        }
    }
}
