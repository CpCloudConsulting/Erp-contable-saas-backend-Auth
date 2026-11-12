import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.middleware.js';
import { CatalogErrors } from '../../shared/errors/CatalogErrors.js';

export function requirePermission(permission: string) {

  return (
    req: AuthRequest,
    res: Response,
    next: NextFunction
  ): void => {

    const user = req.user;

    if (!user) {
      throw CatalogErrors.UNAUTHORIZED('Usuario no autenticado');
    }


    const hasPermission =
      user.permissions?.includes(permission);

    if (!hasPermission) {
      throw CatalogErrors.FORBIDDEN();
    }

    next();
  };
}