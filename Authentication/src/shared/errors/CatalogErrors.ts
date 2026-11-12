import { FunctionalError } from './FunctionalError.js';

export const CatalogErrors = {
  VALIDATION_ERROR: (details?: unknown) =>
    new FunctionalError({
      code: 'VALIDATION_ERROR',
      message: 'Los datos enviados no son válidos.',
      statusCode: 400,
      details,
    }),

  RESOURCE_NOT_FOUND: (resource: string) =>
    new FunctionalError({
      code: 'RESOURCE_NOT_FOUND',
      message: `${resource} no existe.`,
      statusCode: 404,
    }),

  BUSINESS_RULE_VIOLATION: (message: string) =>
    new FunctionalError({
      code: 'BUSINESS_RULE_VIOLATION',
      message,
      statusCode: 422,
    }),

  DUPLICATE_RESOURCE: (resource: string) =>
    new FunctionalError({
      code: 'DUPLICATE_RESOURCE',
      message: `${resource} ya se encuentra registrado.`,
      statusCode: 409,
    }),

  INVALID_CREDENTIALS: () =>
    new FunctionalError({
      code: 'INVALID_CREDENTIALS',
      message: 'Usuario o contraseña incorrectos.',
      statusCode: 401,
    }),

  FORBIDDEN: (message = 'No tienes permisos para realizar esta operación.') =>
    new FunctionalError({
      code: 'FORBIDDEN',
      message,
      statusCode: 403,
    }),

  UNAUTHORIZED: (message: string) =>
    new FunctionalError({
      code: 'UNAUTHORIZED',
      message,
      statusCode: 401,
    }),

  TOKEN_EXPIRED: () =>
    new FunctionalError({
      code: 'TOKEN_EXPIRED',
      message: 'Token inválido o expirado',
      statusCode: 401,
    }),

  USER_INACTIVE: () =>
    new FunctionalError({
      code: 'USER_INACTIVE',
      message: 'La cuenta se encuentra inactiva. Contacta al administrador.',
      statusCode: 403,
    }),

  USER_ALREADY_EXISTS: (message: string) =>
    new FunctionalError({
      code: 'USER_ALREADY_EXISTS',
      message,
      statusCode: 409,
    }),

  USER_NOT_FOUND: () =>
    new FunctionalError({
      code: 'USER_NOT_FOUND',
      message: 'El usuario no existe',
      statusCode: 404,
    }),

  SELF_DELETE_NOT_ALLOWED: () =>
    new FunctionalError({
      code: 'SELF_DELETE_NOT_ALLOWED',
      message: 'No puedes eliminar tu propio usuario',
      statusCode: 409,
    }),

  WEAK_PASSWORD: (unmetRules: string[]) =>
    new FunctionalError({
      code: 'WEAK_PASSWORD',
      message: 'La nueva contraseña no cumple la política de seguridad.',
      statusCode: 400,
      details: unmetRules,
    }),

  SAME_PASSWORD: (message = 'La nueva contraseña debe de ser diferente a la actual') =>
    new FunctionalError({
      code: 'SAME_PASSWORD',
      message,
      statusCode: 400,
    }),

  INVALID_OR_EXPIRED_TOKEN: () =>
    new FunctionalError({
      code: 'INVALID_OR_EXPIRED_TOKEN',
      message: 'El enlace de recuperación no es válido o ha expirado.',
      statusCode: 400,
    }),

};