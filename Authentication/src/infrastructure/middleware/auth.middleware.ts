import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { VerifyActiveUserUseCase } from '../../application/use-cases/user/verify-active-user.usecase.js';
import { CatalogErrors } from '../../shared/errors/CatalogErrors.js';
import { Users } from '../../domain/models/login.models.js';

export interface AuthRequest extends Request {
  user?: Users;
}

export function createAuthenticate() {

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

      payload = jwt.verify(
        token,
        process.env.JWT_SECRET!
      ) as Users;

    } catch {

      throw CatalogErrors.TOKEN_EXPIRED();
    }

    /*if (!await verifyActiveUser.execute(payload.id)) {
      throw CatalogErrors.USER_INACTIVE();
    }*/

    req.user = payload;

    next();
  };
}