import { notFound } from '../../shared/errors.js';
import type { UpsertUserInput, UserProfile, UserRepository } from './user.types.js';

/** User/city profile management, independent of XML parsing and payments. */
export class UserService {
  constructor(private readonly repository: UserRepository) {}

  async getById(id: string): Promise<UserProfile> {
    const user = await this.repository.findById(id);
    if (!user) throw notFound('Kullanici bulunamadi');
    return user;
  }

  async getByCityAndGame(cityId: string, gameId: string): Promise<UserProfile | null> {
    return this.repository.findByCityAndGame(cityId, gameId);
  }

  async upsertProfile(input: UpsertUserInput): Promise<UserProfile> {
    return this.repository.upsertProfile(input);
  }
}
