# syntax=docker/dockerfile:1
# The version of `@plone/aurora` in the `configDependencies` of
# `pnpm-workspace.yaml`. `make build-image` and the CI pass it.
ARG AURORA_VERSION=1.0.0-alpha.28
FROM plone/aurora-builder:${AURORA_VERSION} AS builder

# The app and its add-ons in `packages/`, without what `.dockerignore` lists,
# over the project of the builder image. The builder's pnpm store already has
# `@plone/aurora` and its dependencies: only what this app adds is downloaded.
COPY --chown=node . /app/

RUN <<EOT
    set -e
    # Keep pnpm from asking to recreate `node_modules`: there's no TTY here.
    export CI=true
    pnpm install --frozen-lockfile
    pnpm build
    # Keep only what the server needs at runtime.
    pnpm install --prod --frozen-lockfile
EOT

FROM plone/aurora-prod-config:${AURORA_VERSION}

LABEL maintainer="Plone Community <collective@plone.org>" \
      org.label-schema.name="plone-aurora-demo-frontend" \
      org.label-schema.description="Plone Aurora demo site frontend image." \
      org.label-schema.vendor="Plone Community"

# The image runs `node server.js ./build/server/index.js` on port 3000.
COPY --from=builder /app/ /app/
