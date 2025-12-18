# Electron Desktop App - POC

Desktop application for a Desktop App Portal, built with Electron and TypeScript.

## Overview

This is a cross-platform desktop wrapper for the a Desktop App Portal, providing a native application experience for Windows, macOS, and Linux.

## Tech Stack

- **Electron** - Cross-platform desktop framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **Electron Forge** - Build and packaging toolkit

## Prerequisites

- Node.js 20 or higher
- yarn or yarn

## Installation

```bash
yarn install
```

## Development

Start the application in development mode:

```bash
yarn start
```

This launches the app with hot-reload enabled for quick development.

## Building

### Package the Application

Create a packaged executable for your current platform:

```bash
yarn package
```

### Create Distributables

Generate installers and distributables:

```bash
yarn make
```

This creates platform-specific installers in the `out/make` directory:

- **Windows**: Setup.exe (Squirrel installer)
- **macOS**: DMG and ZIP
- **Linux**: DEB and RPM packages

## GitHub Actions

### Build Windows Executable

The project includes an automated workflow for building Windows installers through GitHub Actions.

**Workflow**: `.github/workflows/build-windows.yml`

**Trigger**: Manual dispatch (workflow_dispatch)

**What it does**:

- Builds the application on Windows runners
- Creates Windows installer using Squirrel.Windows
- Uploads build artifacts to GitHub

**How to use**:

1. Go to the **Actions** tab in your GitHub repository
2. Select **Build Windows Executable** workflow
3. Click **Run workflow** button
4. Wait for the build to complete (usually 5-10 minutes)
5. Download the artifacts from the workflow run

**Generated artifacts**:

- `Setup.exe` - Windows installer for end users
- `.nupkg` - NuGet package for updates
- `RELEASES` - Update manifest file

**Artifact retention**: 30 days

## Project Structure

```
src/
  ├── main.ts        # Main process entry point
  ├── preload.ts     # Preload script for secure IPC
  └── assets/        # Application icons and resources
```

## Configuration

- `forge.config.ts` - Electron Forge configuration
- `package.json` - Project metadata and scripts
- `tsconfig.json` - TypeScript configuration
- `vite.*.config.ts` - Vite build configurations

## License

MIT
