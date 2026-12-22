export const PBX_PROVIDER = Symbol('PBX_PROVIDER');

export interface PbxProvider {
  readonly providerName: string;
  isConnected(): Promise<boolean>;
  triggerPage(zone: string, priority: string, message: string): Promise<void>;
  originateCallback(extension: string, destinationPhone: string): Promise<void>;
}