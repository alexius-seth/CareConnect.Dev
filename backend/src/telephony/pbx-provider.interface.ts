export const PBX_PROVIDER = Symbol('PBX_PROVIDER');

export interface PbxProvider {
  getStatus(): { provider: string; ready: boolean };
}