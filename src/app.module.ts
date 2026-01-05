import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { PocketbaseModule } from './pocketbase/pocketbase.module';
import { CommentsModule } from './comments/comments.module';
import { PostsModule } from './posts/posts.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [PocketbaseModule, CommentsModule, PostsModule, AuthModule,
    ConfigModule.forRoot({ isGlobal: true })
  ],
  providers: [AppService],
})
export class AppModule {}
