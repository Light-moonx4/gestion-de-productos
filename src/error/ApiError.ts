export type Error = 'ApiError' | 'NetworkError' | 'UnknownError';

export class ApiError extends Error {
  constructor(public type: Error, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}