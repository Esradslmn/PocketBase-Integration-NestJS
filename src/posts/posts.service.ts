import { Inject, Injectable, Logger } from '@nestjs/common';
import PocketBase from 'pocketbase'; //add packages for pocketbase
import { AuthService } from 'src/auth/auth.service'; //import AuthService to handle authentication

@Injectable()
export class PostsService {
  private readonly logger = new Logger(PostsService.name);
  constructor(
    @Inject('POCKETBASE_INSTANCE')
    private readonly pocketbaseClient: PocketBase,
    private readonly authService: AuthService,//Inject AuthService to manage login
  ) {} //Inject PocketBase instance and AuthService

  async findAllPosts() {
    await this.authService.loginIfNeeded(); //Ensure logged in before making requests
    this.logger.log('Fetching all posts from PocketBase...');
    const records = await this.pocketbaseClient.collection('posts').getFullList({
      sort: '-created',
    });// Fetch all records from 'posts' collection, sorted by creation date descending

    this.logger.log(`Fetched ${records.length} posts from PocketBase.`);
   return records.map((post) => ({
      id: post.id,
      title: post.title,   
      content: post.content,
      created: post.created,
    }));// Map records to desired format
  }
}
