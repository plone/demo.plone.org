import type { ConfigType } from '@plone/registry';
import type { BlockConfigBase } from '@plone/types';
import SystemBlockInfo from './System';

export default function install(config: ConfigType) {
  config.blocks.blocksConfig.system =
    SystemBlockInfo as unknown as BlockConfigBase;

  // Callouts have no width policy in Aurora, which keeps them at the default
  // width. Let them be as narrow as text, like the disclaimer of the front
  // page.
  config.blocks.plateBlocksConfig = {
    ...config.blocks.plateBlocksConfig,
    callout: {
      ...config.blocks.plateBlocksConfig?.callout,
      blockWidth: {
        defaultWidth: 'default',
        widths: ['narrow', 'default'],
      },
    },
  };

  return config;
}
