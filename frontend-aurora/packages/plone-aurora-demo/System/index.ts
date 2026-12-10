import React from 'react';
import type { BlockConfigBase } from '@plone/types';
import { InfoIcon } from '@plone/icons';
import SystemBlockView from './SystemBlockView';

/**
 * Shows the versions of the frontend and of the backend, like the System
 * block of the Volto demo.
 */
const SystemBlockInfo = {
  id: 'system',
  title: 'System',
  view: SystemBlockView,
  edit: React.lazy(() => import('./SystemBlockEdit')),
  category: 'common',
  // A list of versions reads like text, so the block is as wide as text.
  defaultBlockWidth: 'narrow',
  icon: InfoIcon,
} satisfies Partial<BlockConfigBase>;

export default SystemBlockInfo;
