import { WebSocketGateway, SubscribeMessage, MessageBody, ConnectedSocket, OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect, WebSocketServer, WsException } from "@nestjs/websockets";
import { BadRequestException, Logger, UseFilters, UseGuards, UseInterceptors, UsePipes, ValidationPipe } from "@nestjs/common";
import { Socket, Server } from "socket.io";
import { ChatFilter } from "./chat.filter";
import { ChatGuard } from "./chat.guard";
import { ChatInterceptor } from "./chat.interceptor";
import { ChatMessageDto } from "./chat-message.dto";

@WebSocketGateway({ namespace: '/chatting', cors: true })
@UseGuards(ChatGuard)
@UseFilters(new ChatFilter())
@UseInterceptors(ChatInterceptor)
export class chatGatway implements OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit {
    @WebSocketServer()
    server: Server
    private logger = new Logger('chatGatway');
    handleConnection(client: Socket) {
        this.logger.log(`Client connected: ${client.id} - Handshake: ${JSON.stringify(client.handshake)}`);
    }
    handleDisconnect(client: Socket) {
        this.logger.log(`Client disconnected: ${client.id}`);
    }
    afterInit(server: Server) {
        this.logger.log('server initiated')
    }
    @SubscribeMessage('message')
    async handleMessage(
        @MessageBody(new ValidationPipe({
            whitelist: true,
            transform: true,
            exceptionFactory: (errors) => {
                const messages = errors
                    .map(err => err.constraints ? Object.values(err.constraints).join(', ') : 'Unknown validation error')
                    .join('; ');
                return new WsException(messages);  
            },
        })) data: ChatMessageDto,  
        @ConnectedSocket() client: Socket,
    ) {
        this.server.emit('message', data.message);
    }

}
