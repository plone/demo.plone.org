import type { Content, GetSystemResponse } from '@plone/types';
import auroraPackageJson from '@plone/aurora/package.json';
import type { SystemInformation } from './types';

/** Whether a System block is anywhere in the blocks of the content. */
export function hasSystemBlock(value: unknown): boolean {
  if (Array.isArray(value)) return value.some(hasSystemBlock);
  if (!value || typeof value !== 'object') return false;
  const node = value as Record<string, unknown>;
  return node['@type'] === 'system' || Object.values(node).some(hasSystemBlock);
}

/**
 * The versions that the System block shows, only for the pages that have
 * one. Registered as a `rootLoaderData` utility.
 */
export async function loadSystemInformation({
  cli,
  content,
}: {
  cli: { getSystem: () => Promise<{ data: GetSystemResponse }> };
  content: Content;
}): Promise<{ status: number; data: unknown }> {
  if (!hasSystemBlock(content?.blocks)) {
    return { status: 200, data: {} };
  }
  let backend: SystemInformation['backend'] = null;
  try {
    // `@system` needs the "Plone Site Setup: Overview" permission. The demo
    // backend gives it to everyone; on other sites, the users without it
    // get the frontend version only.
    backend = (await cli.getSystem()).data;
  } catch {
    backend = null;
  }
  const systemInformation: SystemInformation = {
    aurora: auroraPackageJson.version,
    backend,
  };
  return { status: 200, data: { systemInformation } };
}
