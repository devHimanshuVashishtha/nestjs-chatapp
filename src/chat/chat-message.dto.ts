import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class ChatMessageDto {
  @IsString()
  @IsNotEmpty({ message: 'Message should not be empty' })
  @MaxLength(200, { message: 'Message is too long' })
  message: string;
}
