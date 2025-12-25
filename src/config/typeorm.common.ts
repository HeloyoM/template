import { registerAs } from "@nestjs/config";
import { RefreshSession } from "@template/common/auth/models/refreshSession.entity";
import { User } from "@template/common/auth/models/user.entity";
import { config as dotenvConfig } from 'dotenv';
import { DataSource, DataSourceOptions } from "typeorm";

dotenvConfig({ path: '.env' });

const config = {
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: '12345678',
    database: 'template',

    autoLoadEntities: true,
    synchronize: true, // for development

    entities: [User, RefreshSession
        //"dist/common/**/models/*{.js,.ts}",
    ],
}

export default registerAs('typeormCommon', () => config)
export const connectionSource = new DataSource(config as DataSourceOptions);
