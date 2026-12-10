import type { RootLoaderData } from '@plone/types';
import { useRouteLoaderData } from 'react-router';
import './types';

// The block has no data: it shows what the root loader read for the page.
const SystemBlockView = () => {
  const rootData = useRouteLoaderData<RootLoaderData>('root');
  const info = rootData?.systemInformation;
  const backend = info?.backend;

  if (!info) return null;

  const versions: Array<[string, string | undefined]> = [
    ['Plone Aurora', info.aurora],
    ...(backend
      ? ([
          ['Plone', backend.plone_version],
          ['plone.restapi', backend.plone_restapi_version],
          ['CMF', backend.cmf_version],
          ['Zope', backend.zope_version],
          ['Python', backend.python_version],
          ['PIL', backend.pil_version],
        ] as Array<[string, string | undefined]>)
      : []),
  ];

  return (
    <div className="block-system__body">
      <ul className="block-system__list">
        {versions
          .filter(([, version]) => version)
          .map(([name, version]) => (
            <li key={name} className="block-system__item">
              {name} {version}
            </li>
          ))}
      </ul>
      {!backend && (
        <p className="block-system__note">
          Log in as a site administrator to see the versions of the backend.
        </p>
      )}
      {backend && backend.debug_mode !== 'No' && (
        <p className="block-system__note">
          The backend runs in debug mode, which is meant for development and
          makes the site slower.
        </p>
      )}
    </div>
  );
};

export default SystemBlockView;
