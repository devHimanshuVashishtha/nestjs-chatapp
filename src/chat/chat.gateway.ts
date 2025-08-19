import { WebSocketGateway, SubscribeMessage, MessageBody, ConnectedSocket, OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect } from "@nestjs/websockets";
import { Logger } from "@nestjs/common";
import { Socket, Server } from "socket.io";

@WebSocketGateway({ namespace: '/chatting', cors: true })

export class chatGatway implements OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit {
    private logger = new Logger('chatGatway');
    handleConnection(client: Socket) {
        this.logger.log('client connected', client.id)
    }
    handleDisconnect(client: Socket) {
        this.logger.log('client Disconnected', client.id)

    }
    afterInit(server: Server) {
        this.logger.log('server initiated')
    }
    @SubscribeMessage('message')
    handleMessage(
        @MessageBody() message: String,
        @ConnectedSocket() client: Socket,
    ): void {
        client.broadcast.emit('message', message)
    }

}