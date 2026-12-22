import { Controller, Get, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TelephonyModule } from './telephony/telephony.module';
import { AuthModule } from './auth/auth.module';

@Controller('health')
class HealthController {
  @Get()
  check() {
    return { status: 'ok' };
  }
}

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TelephonyModule,
    AuthModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}