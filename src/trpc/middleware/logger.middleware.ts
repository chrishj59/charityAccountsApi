import { Injectable, Logger } from '@nestjs/common';
import { MiddlewareOptions, TRPCMiddleware } from 'nestjs-trpc';
import { IAppContext } from '../context/context.interface';
import { headers } from 'next/headers';
@Injectable()
export class LoggerMiddleware implements TRPCMiddleware {
  private readonly logger = new Logger(LoggerMiddleware.name);
  async use(opts: MiddlewareOptions<IAppContext>) {
    const start = Date.now();
    const { next, path, type, input } = opts;
    const { req, res } = opts.ctx;
    const result = await next();

    const meta = {
      path,
      type,
      durationMs: Date.now() - start,
      method: req.method,
      statusCode: res.statusCode,
      ip: req.ip,
      headers: req.headers,
    };

    result.ok
      ? this.logger.log('Success', meta)
      : this.logger.error('error', meta);
    return result;
  }
}
