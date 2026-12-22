import { Injectable } from '@nestjs/common';
import { PbxProvider } from './pbx-provider.interface';

@Injectable()
export class MockPbxProvider implements PbxProvider {
  getStatus() {
    return { provider: 'mock', ready: true };
  }
}