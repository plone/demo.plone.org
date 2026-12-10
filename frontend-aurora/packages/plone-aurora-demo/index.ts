import type { ConfigType } from '@plone/registry';
import type { BlockConfigBase } from '@plone/types';
import SystemBlockInfo from './System';

export default function install(config: ConfigType) {
  config.blocks.blocksConfig.system =
    SystemBlockInfo as unknown as BlockConfigBase;

  return config;
}
