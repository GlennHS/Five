# How to do a release

1. Make sure you're happy with `dev` and it's all tested and working
2. Checkout `dev` locally
3. Go to changelog.ts and copy latest changelog JSON (top = newest)
4. Update the copied changelog with the newest additions and bump version number
5. Go to Constants.ts and bump version number to same as latest changelog
6. Run locally and test that changelog shows on hard refresh
7. Commit locally with "chore: bump version to {version}" prefix and push
8. Submit PR and test Vercel deployment
9. Merge to `main` and then submit merge PR targeting `release` from `main`. Wait for Vercel deployment and check it
9. If happy with deployment, merge PR to `release` and check Vercel deploy & live site update accordingly