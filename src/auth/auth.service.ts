import { Inject, Injectable, Logger } from '@nestjs/common';
import PocketBase from 'pocketbase'; //add packages for pocketbase
import { ConfigService } from '@nestjs/config';//import ConfigService to access environment variables

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  constructor(
    @Inject('POCKETBASE_INSTANCE')
    private readonly pocketbaseClient: PocketBase,
    private readonly configService: ConfigService
  ) { } //Inject PocketBase instance and ConfigService

  async loginIfNeeded() {
    if (this.pocketbaseClient.authStore.isValid) {
      this.logger.log('Already logged in to PocketBase');
      return;
    }

    try {
      this.logger.log('Logging in to PocketBase...');

      const email = this.configService.getOrThrow<string>('PB_USER_EMAIL');
      const password = this.configService.getOrThrow<string>('PB_USER_PASS');
      await this.pocketbaseClient
        .collection('_superusers')
        .authWithPassword(email, password);
      this.logger.log('Successfully logged in to PocketBase');
    } catch (error) {
      this.logger.error('Failed to log in to PocketBase', error);
      throw error;
    }
  }

  logout() {
    this.pocketbaseClient.authStore.clear();
    this.logger.log('Logged out from PocketBase');
  }

}
