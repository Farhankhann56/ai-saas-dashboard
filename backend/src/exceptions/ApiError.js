/**
 * Base class for every error the API throws intentionally. errorHandler
 * middleware catches ApiError and turns it straight into the right HTTP
 * status + JSON envelope — controllers just `throw`, they never touch
 * res.json() for error cases.
 */
export class ApiError extends Error {
  constructor(message = 'Something went wrong', statusCode = 400, errors = null) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.errors = errors;
    Error.captureStackTrace(this, this.constructor);
  }
}
