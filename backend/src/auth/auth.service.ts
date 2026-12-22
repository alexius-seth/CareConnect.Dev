import {
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { randomBytes, scryptSync, timingSafeEqual } from 'crypto';
import { AuthUser, SafeUser, SessionRecord } from './auth.types';

export const SESSION_COOKIE_NAME = 'careconnect_session';

@Injectable()
export class AuthService {
  private readonly sessionTtlMs = 1000 * 60 * 60 * 8; // 8 hours
  private readonly maxFailedAttempts = 5;
  private readonly lockoutMs = 1000 * 60 * 15; // 15 minutes

  private readonly failedAttempts = new Map<
    string,
    { count: number; lockedUntil: number }
  >();

  private readonly sessions = new Map<string, SessionRecord>();

  private readonly users: AuthUser[] = [
    {
      id: 'u-demo-1',
      email: 'demo@careconnect.local',
      name: 'CareConnect User',
      passwordHash: this.hashPassword('DemoPass123!'),
    },
  ];

  private hashPassword(password: string): string {
    const salt = randomBytes(16).toString('hex');
    const derived = scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${derived}`;
  }

  private verifyPassword(password: string, storedHash: string): boolean {
    const [salt, key] = storedHash.split(':');
    if (!salt || !key) return false;
    const derived = scryptSync(password, salt, 64);
    const keyBuf = Buffer.from(key, 'hex');
    if (derived.length !== keyBuf.length) return false;
    return timingSafeEqual(derived, keyBuf);
  }

  login(email: string, password: string) {
    const normalized = email.trim().toLowerCase();
    const lockState = this.failedAttempts.get(normalized);
    const now = Date.now();

    if (lockState && lockState.lockedUntil > now) {
      throw new HttpException(
        'Too many failed attempts. Try again later.',
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    const user = this.users.find((u) => u.email.toLowerCase() === normalized);
    if (!user || !this.verifyPassword(password, user.passwordHash)) {
      const nextCount = (lockState?.count ?? 0) + 1;
      const lockedUntil =
        nextCount >= this.maxFailedAttempts ? now + this.lockoutMs : 0;
      this.failedAttempts.set(normalized, { count: nextCount, lockedUntil });
      throw new UnauthorizedException('Invalid credentials');
    }

    this.failedAttempts.delete(normalized);

    const token = randomBytes(32).toString('hex');
    const expiresAt = now + this.sessionTtlMs;
    this.sessions.set(token, { token, userId: user.id, expiresAt });

    return {
      token,
      expiresAt,
      user: this.sanitizeUser(user),
    };
  }

  getUserByToken(token: string | undefined): SafeUser | null {
    if (!token) return null;
    const session = this.sessions.get(token);
    if (!session) return null;

    if (session.expiresAt <= Date.now()) {
      this.sessions.delete(token);
      return null;
    }

    const user = this.users.find((u) => u.id === session.userId);
    return user ? this.sanitizeUser(user) : null;
  }

  logout(token: string | undefined) {
    if (token) {
      this.sessions.delete(token);
    }
  }

  private sanitizeUser(user: AuthUser): SafeUser {
    const { passwordHash: _ignored, ...safe } = user;
    return safe;
  }
}