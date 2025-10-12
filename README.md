# bun-install-non-deterministic-repro

Reproduction case for a bug in `bun install` where it picks a random package
version to use at the root of its `node_modules` when multiple versions are
available. This occurs when using `--linker=isolated` and workspaces.

Looking at the output in GitHub Actions, we can see that the version for passing
jobs is different than the one for failing jobs, when they should be identical.
