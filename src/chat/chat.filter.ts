import { Catch, ArgumentsHost, WsExceptionFilter } from '@nestjs/common';
import { WsException } from '@nestjs/websockets';
import { Socket } from 'socket.io';


@Catch(WsException)
export class ChatFilter implements WsExceptionFilter {
  catch(exception: WsException, host: ArgumentsHost) {
    const context = host.switchToWs();
    const client = context.getClient<Socket>();

    const error = exception.getError();
    const message = typeof error === 'string' ? error : (error || 'Unexpected error');

    client.emit('error', {
      status: 'error',
      message,
    });
  }
}

