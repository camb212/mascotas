import { Module } from '@nestjs/common';
import { AuthController } from './mascotas.controller';
import { AuthService } from './mascotas.service';

@Module({
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule {}
