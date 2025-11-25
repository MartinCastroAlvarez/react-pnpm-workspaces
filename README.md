# React PNPM Workspaces

This is a monorepo project managed with [pnpm workspaces](https://pnpm.io/workspaces). It contains a web application, a React Native mobile application, and a shared UI library.

## Project Structure

The project is organized as follows:

- **apps/**: Contains application source code.
  - **web**: The web application (React).
  - **mobile**: The mobile application (React Native).
- **packages/**: Contains shared libraries.
  - **ui**: Shared UI components and logic.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [pnpm](https://pnpm.io/) (v8 or later)

### Installation

To install all dependencies for the entire monorepo, run:

```bash
pnpm install
```

### Running Applications

### Running Applications

You can run the applications using the convenience scripts in the root `package.json`:

```bash
# Run the web app (Vite)
pnpm dev:web

# Run the mobile app (Expo)
pnpm dev:mobile
```

### Building Applications

```bash
# Build the web app
pnpm build:web

# Build the mobile app (TypeScript check)
pnpm build:mobile
```

## Workspaces

This project uses `pnpm-workspace.yaml` to define the workspace structure:

```yaml
packages:
  - 'apps/*'
  - 'packages/*'
```

## Adding Dependencies

To add a dependency to a specific workspace:

```bash
pnpm add <package-name> --filter <workspace-name>
```

To add a dependency to the root:

```bash
pnpm add <package-name> -w
```
