/**
 * Custom Error classes for the AI Service Layer
 */

export class AIError extends Error {
  constructor(message: string, public statusCode: number = 500) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class AIValidationError extends AIError {
  constructor(message: string = "AI Validation Error") {
    super(message, 400);
  }
}

export class AINetworkError extends AIError {
  constructor(message: string = "AI Network Error") {
    super(message, 502);
  }
}

export class AIRateLimitError extends AIError {
  constructor(message: string = "AI Rate Limit Exceeded") {
    super(message, 429);
  }
}

export class AIAuthenticationError extends AIError {
  constructor(message: string = "AI Authentication Error") {
    super(message, 401);
  }
}

export class AIProviderError extends AIError {
  constructor(message: string = "AI Provider Error") {
    super(message, 500);
  }
}
