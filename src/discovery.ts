import type { Host } from './server.ts';

// Finding hosts on the local network.
//
// TAPIS_DISCOVERY_CHANNEL, a number from 1024 to 65535, separates groups of
// hosts: a lookup only finds hosts advertised under the same number. It is read
// at each call. Without it everybody is on one fixed channel.

export interface FoundHost {
  address: string; // IPv4, one the asking machine can connect to
  port: number;
  tables: { id: string; game: string }[];
}

// Makes a listening host discoverable until stop(). Resolves once it is.
export async function advertise(_host: Host): Promise<{ stop(): Promise<void> }> {
  return { stop: async () => {} }; // not written yet
}

// The hosts found within timeoutMs, each listed once.
export async function discover(_timeoutMs: number): Promise<FoundHost[]> {
  return []; // not written yet
}
