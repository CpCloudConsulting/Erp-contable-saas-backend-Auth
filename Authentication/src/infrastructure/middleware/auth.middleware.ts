import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { CatalogErrors } from '../../shared/errors/CatalogErrors.js';
import { Users } from '../../domain/models/login.models.js';
import { JwtSecretProvider } from '../security/jwt-secret.js';

export interface AuthRequest extends Request {
  user?: Users;
}

export function createAuthenticate() {
  const secretProvider = new JwtSecretProvider();
  let secretPromise: Promise<string> | null = null;

  return async function authenticate(
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> {

    const header = req.headers.authorization;
    
    if (!header?.startsWith('Bearer ')) {
      throw CatalogErrors.UNAUTHORIZED('Token requerido');
    }

    const token = header.substring(7);
    let payload: Users;

    try {
      secretPromise ??= secretProvider.getSecret();
      const  secret = await secretPromise;

      payload = jwt.verify(
        token,
        secret
      ) as Users;

    } catch (err) {
      throw CatalogErrors.TOKEN_EXPIRED();
    }

    req.user = payload;

    next();
  };
}