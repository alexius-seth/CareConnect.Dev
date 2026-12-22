export interface AuthUser {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
}

export type SafeUser = Omit<AuthUser, 'passwordHash'>;

export interface SessionRecord {
  token: string;
  userId: string;
  expiresAt: number;
}

export interface RequestWithUser {
  user?: SafeUser;
  sessionToken?: string;
}