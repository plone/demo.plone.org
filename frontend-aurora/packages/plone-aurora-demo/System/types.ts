import type { GetSystemResponse } from '@plone/types';

/** The data that the root loader gives to the System block. */
export interface SystemInformation {
  /** The version of Plone Aurora that the frontend runs. */
  aurora: string;
  /** The `@system` data of the backend. Only the users with the
   * "Plone Site Setup: Overview" permission can read it. */
  backend: GetSystemResponse | null;
}

declare module '@plone/types' {
  export interface RootLoaderData {
    systemInformation?: SystemInformation | null;
  }
}
