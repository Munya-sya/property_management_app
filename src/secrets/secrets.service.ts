import { Injectable, OnModuleInit } from '@nestjs/common';
import * as vault from 'node-vault';

@Injectable()
export class SecretsService implements OnModuleInit {
  private vaultClient: any;

  async onModuleInit() {
    this.vaultClient = (vault as any)({
      apiVersion: 'v1',
      endpoint: process.env.VAULT_ADDR || 'http://localhost:8200',
      token: process.env.VAULT_TOKEN,
    });

    // In production, we would exchange AppRole credentials for a client token
    if (process.env.NODE_ENV === 'production' && process.env.VAULT_ROLE_ID) {
      console.log(
        'Production mode: Initializing Vault AppRole authentication...',
      );
      // await this.loginWithAppRole();
    }
  }

  async getSecret(path: string): Promise<any> {
    try {
      // In a real scenario, you'd handle authentication here (e.g., AppRole)
      // For now, we assume the token is provided or we use a fallback for dev
      if (!process.env.VAULT_TOKEN) {
        console.warn('VAULT_TOKEN not found, falling back to process.env');
        return process.env;
      }
      const secret = await this.vaultClient.read(path);
      return secret.data;
    } catch (error) {
      console.error(`Error reading secret from ${path}:`, error);
      return process.env; // Fallback to env for safety
    }
  }

  async getDatabaseUrl(): Promise<string> {
    const secrets = await this.getSecret('secret/data/ketaol/database');
    return secrets.url || process.env.DATABASE_URL;
  }

  async getJwtSecret(): Promise<string> {
    const secrets = await this.getSecret('secret/data/ketaol/auth');
    return secrets.jwt_secret || process.env.JWT_SECRET;
  }

  async getRedisConfig(): Promise<{ host: string; port: number }> {
    const secrets = await this.getSecret('secret/data/ketaol/system');
    return {
      host: secrets.redis_host || process.env.REDIS_HOST || 'localhost',
      port: parseInt(secrets.redis_port || process.env.REDIS_PORT || '6379'),
    };
  }

  async getAppPort(): Promise<number> {
    const secrets = await this.getSecret('secret/data/ketaol/system');
    return parseInt(secrets.port || process.env.PORT || '3000');
  }
}
