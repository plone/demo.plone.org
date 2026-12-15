# 2026-12-15

- Update to Plone 6.2.4. The Aurora backend now uses the `plone.restapi` and `plone.volto` versions of Plone 6.2.4 instead of its own overrides. @sneridagh

# 2026-12-10

- Add a separate backend for the Aurora demo, `backend-aurora`, with the `plone.volto:aurora` profile. Rename the `seven` stack to `aurora-demo-plone-org`. @sneridagh
- Remove the old `seven-plone-org` stack, which still served aurora.demo.plone.org next to the new stack. @sneridagh
- Add the welcome page of the Aurora demo, "Welcome to Plone Aurora!", in the Plate format of Plone Aurora, and the System block to the `plone-aurora-demo` add-on. @sneridagh

# 2026-11-11

- Remove use of `pkg_resources`.  @mauritsvanrees
- Update to Plone 6.2.3. @mauritsvanrees

# 2026-10-31

- Update to Volto 19.6.1. @sneridagh

# 2026-10-25

- Update to Plone 6.2.2.1. @davisagli
- Update to Volto 19.5.1. @davisagli

# 2026-09-11

- Update to Plone 6.2.2. @mauritsvanrees

# 2026-07-05

- Update to Plone 6.2.1. @mauritsvanrees
- Update Volto to 19.3.0 and Volto Light Theme to 8.0.0-alpha.31. @ericof

# 2026-05-30

- Update other demos to Plone 6.2 and Volto 19. @pbauer
- Add a mosaic page to the classic demo. @pbauer

# 2026-05-19

- Update demo.plone.org/next to Plone 6.2.0, Volto 19.0.0, and Volto Light Theme 8.0.0-alpha.28. @mauritsvanrees, @davisagli

# 2026-05-08

- Update demo.plone.org/next to Plone 6.2.0rc2. @mauritsvanrees

# 2026-03-27

- Update demo.plone.org/next to Plone 6.2.0rc1. @mauritsvanrees

# 2026-03-05

- Add a Plone 6.2.0a1 backend for demo.plone.org/next. @davisagli

# 2026-03-04

- Add Volto 19 demo on demo.plone.org/next. @davisagli

# 2026-02-09

- Update to Plone 6.1.4, Volto 18.32.1, and Volto Light Theme 7.7.0. @mauritsvanrees @davisagli

# 2025-10-30

- Update frontend Dockerfiles to make sure packages are properly locked. @davisagli

# 2025-10-05

- Update to Plone 6.1.3, Volto 18.27.3, and Volto Light Theme 7.2.0. @mauritsvanrees @sneridagh @davisagli

# 2025-07-22

- Pin `plone.staticresources==2.3.1` @petschki

# 2025-07-14

- Update to volto-light-theme 7.0.0-alpha.14 to fix login @pbauer
- Add kitconcept.voltolighttheme == 7.0.0a14 for behaviors @pbauer

# 2025-06-26

- Update to Plone 6.1.2 and Volto 18.23.0 @davisagli

# 2025-06-25

- Add collective.honeypot to Volto demo. @davisagli

# 2025-06-16

- Bring back the login `portal_action` in main Volto demo site. @sneridagh

# 2025-05-19

- Pin `plone.staticresources==2.2.6` and `plonetheme.barceloneta==3.2.4` @petschki

# 2025-03-25

- Update to Plone 6.1.1 @pbauer

# 2025-02-28

- Pin `plone.staticresources==2.2.3` @petschki

# 2025-02-09

- Add Links to volto.demo.plone.org. @pbauer
- Use uv in classic demo @pbauer

# 2025-02-07

- Update to Plone 6.1.0 and Volto 18.8.1 @mauritsvanrees @davisagli

# 2024-12-24

- Merry Christmas!
- Update to Plone 6.1b2 and Volto 18.4.0 @mauritsvanrees @sneridagh

# 2024-09-07

- Update instructions. [ksuess]

# 2024-05-17

- Update distribution content and update plone.distribution to 2.0.0a1. [fredvd]

- Pin plone.distribution to 1.0.0b4 for now to get backend distribution back up and running. [fredvd]

# 2024-04-23

- Add demo for vanilla volto without add'ons or themes to be hosted at volto.demo.plone.org. [fredvd]

- Add support for an instance-local.yaml file in the backend which is git ignored, so you can locally change storage for the backend. [fredvd]

# 2024-03-08

- Switch to plone.distribution. [pbauer]

- Add distribution voltodemo, use volto-light-theme and add some demo content. [pbauer]

- Add distribution classicdemo and add easyform. [pbauer]

# 2024-02-23

- Run a single workflow for build and deploy, twice a day. [fredvd]

- Change stack name on cluster to demo-plone-org to match other names. [fredvd]

- update workflow actions [fredvd]

- Update Volto to 17.15. [fredvd]

# 2022-12-12

- Initial version [collective]
