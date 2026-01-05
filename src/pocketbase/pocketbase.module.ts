import { Module,Global } from '@nestjs/common';
import PocketBase from 'pocketbase';
import { ConfigModule, ConfigService } from '@nestjs/config'; //Add ConfigModule import for environment variables

@Global()
@Module({
  imports: [ConfigModule.forRoot()], //Initialize ConfigModule to use .env variables
  providers: [{
    provide: 'POCKETBASE_INSTANCE', //Provide PocketBase instance globally
    useFactory:  (configService:ConfigService) => {
      const url = configService.get<string>('POCKETBASE_URL');
      return new PocketBase(url);
    },
    inject: [ConfigService],
  }],
  exports: ['POCKETBASE_INSTANCE'], //Export the PocketBase instance for use in other modules
})
export class PocketbaseModule {}
