export interface UserProfile {
  id: string;
  cityId: string;
  gameId: string;
  townName: string;
  clanName: string | null;
  clanId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface UpsertUserInput {
  cityId: string;
  gameId: string;
  townName: string;
  clanName: string | null;
  clanId: string | null;
}

export interface UserRepository {
  findById(id: string): Promise<UserProfile | null>;
  findByCityAndGame(cityId: string, gameId: string): Promise<UserProfile | null>;
  upsertProfile(input: UpsertUserInput): Promise<UserProfile>;
}
