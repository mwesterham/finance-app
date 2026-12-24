### Summary

This finance app is an electron-powered desktop application who allows its users to upload, label, explore, and export financial transactions. It includes automatic categorization of financial transactions based off rules as well as graphs to easily understand month-by-month financial activity. It supports importing financial documents from Chase and Wells Fargo.

Includes auto-updates, so users only need install once.

**Platform:** Windows only for now. Releases (the installer and auto-updates) are built for Windows only; there is no macOS or Linux release.

### Setup

To get started, you may clone the repository and install yourself.

```
npm install
```

```
npm run start
```

### Packaging

To install as a desktop app you may run the following and run the installer.

```
npm run make
```

You can find the executable in the generated `/out` folder

### Publishing directly to releases

Set `GITHUB_TOKEN` with `repo:` permissions

```
export GITHUB_ACTIONS=XXXXXXX

set GITHUB_ACTIONS=XXXXXXX
```

Then publish

```
npm run publish
```

This creates a **draft** release on GitHub Releases. Installed apps do not see it until you review the draft and click Publish.

### New release via github actions

Update `package.json` with new version.


```
"version": "1.0.4",
```

```
git add .
git commit -m "Update latest tag to 1.0.4"
git push
```

```
git tag v1.0.4
```

```
git push origin v1.0.4
```

This kicks off a GitHub Actions workflow. It first runs the tests, lint and the startup smoke test. Only if they all pass does it build the installer and create a **draft** release.

Then open the draft on GitHub Releases, check it, and click Publish. Installed apps update automatically only after you publish.

### Update existing release (testing only)

```
git tag -d vX.X.X
```

```
git tag vX.X.X
```

```
git push --force origin vX.X.X
```