import { NextRequest, NextResponse } from 'next/server';

// Simple in-memory rate limiter (for production, use Redis)
// Note: This won't work across multiple serverless instances
// For production, use @upstash/ratelimit or similar

interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
}

const rateLimits = new Map<string, { count: number; resetTime: number }>();

// Clean up expired entries periodically
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of rateLimits.entries()) {
    if (value.resetTime < now) {
      rateLimits.delete(key);
    }
  }
}, 60000); // Clean up every minute

export function createRateLimiter(config: RateLimitConfig) {
  return function rateLimitMiddleware(request: NextRequest): NextResponse | null {
    // Skip rate limiting in development for easier testing
    if (process.env.NODE_ENV === 'development') {
      return null;
    }

    // Get client IP (handle proxies)
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() 
      || request.headers.get('x-real-ip') 
      || 'unknown';

    const key = `${ip}:${request.nextUrl.pathname}`;
    const now = Date.now();

    let record = rateLimits.get(key);

    if (!record || record.resetTime < now) {
      // New window
      record = {
        count: 1,
        resetTime: now + config.windowMs,
      };
      rateLimits.set(key, record);
      return null;
    }

    record.count++;

    if (record.count > config.maxRequests) {
      const response = NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
      response.headers.set('Retry-After', Math.ceil((record.resetTime - now) / 1000).toString());
      response.headers.set('X-RateLimit-Limit', config.maxRequests.toString());
      response.headers.set('X-RateLimit-Remaining', '0');
      response.headers.set('X-RateLimit-Reset', record.resetTime.toString());
      return response;
    }

    // Add rate limit headers to successful responses
    const response = NextResponse.next();
    response.headers.set('X-RateLimit-Limit', config.maxRequests.toString());
    response.headers.set('X-RateLimit-Remaining', (config.maxRequests - record.count).toString());
    response.headers.set('X-RateLimit-Reset', record.resetTime.toString());

    return null; // Continue to handler
  };
}

// Pre-configured rate limiters
export const apiRateLimiter = createRateLimiter({
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 30, // 30 requests per minute
});

export const authRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 5, // 5 attempts per 15 minutes
});

export const receiptCreationLimiter = createRateLimiter({
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 10, // 10 receipts per minute
});
