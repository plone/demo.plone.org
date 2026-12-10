/**
 * The server-only configuration of plone-aurora-demo.
 */
import type { ConfigType } from '@plone/registry';
import { loadSystemInformation } from '../System/loadSystemInformation';

export default function install(config: ConfigType) {
  // The versions that the System block shows.
  config.registerUtility({
    name: 'SystemInformation',
    type: 'rootLoaderData',
    method: loadSystemInformation,
  });

  return config;
}
