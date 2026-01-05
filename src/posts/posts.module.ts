import { Module } from '@nestjs/common';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { AuthModule } from 'src/auth/auth.module';// Import AuthModule to use AuthService
import { AuthService } from 'src/auth/auth.service';
@Module({
  imports: [AuthModule], //Add AuthModule to imports  
  controllers: [PostsController],
  providers: [PostsService,AuthService],//Add AuthService to providers
})
export class PostsModule {}
