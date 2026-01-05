import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule], //Import ConfigModule to access environment variables
  providers: [AuthService],
  exports: [AuthService], //Export AuthService for use in other modules
})
export class AuthModule {}
