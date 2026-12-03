import { addons } from '@plone/aurora/registry.config';

// A theme on top of Agave, with three skins: https://github.com/plone/xmas-theme
addons.push('@plone/xmas-theme');
// The skin tuner panel, to try Agave's skins on the demo site. Only for demo
// sites: every visitor sees it.
addons.push('@plone/skin-tuner');
addons.push('plone-aurora-demo');

export { addons };
