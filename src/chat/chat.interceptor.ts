import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class ChatInterceptor implements NestInterceptor {
  private logger = new Logger('ChatInterceptor')
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const socket = context.switchToWs().getClient();
    const data = context.switchToWs().getData();
    const start = Date.now()
    return next.handle().pipe(
      tap(() => {
        const time = Date.now() - start
        this.logger.log(`handle message`)
      })
    )
  }
}
