import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MockPbxProvider } from './mock-pbx.provider';
import { PBX_PROVIDER } from './pbx-provider.interface';

@Module({
  providers: [
    MockPbxProvider,
    {
      provide: PBX_PROVIDER,
      useFactory: (config: ConfigService) => {
        const driver = config.get<string>('PBX_DRIVER') ?? 'mock';
        if (driver === 'mock') {
          return new MockPbxProvider();
        }
        return new MockPbxProvider();
      },
      inject: [ConfigService],
    },
  ],
  exports: [PBX_PROVIDER],
})
export class TelephonyModule {}