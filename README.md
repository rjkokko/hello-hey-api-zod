# hello-hey-openapi-zod

Example repo showing how to generate an HTTP client from an OpenAPI specification with `@hey-api/openapi-ts`, generate Zod validators, and enable SDK response validation on top of Fetch.

## Stack

- `@hey-api/openapi-ts`
- `zod` plugin (`'zod'` in codegen config)
- `@hey-api/sdk` plugin response validation (`validator.response = 'zod'`)
- Fetch client (`@hey-api/client-fetch`)
- TypeScript + Node 20+

## Notes on package naming

`@hey-api/sdk` is used as a codegen plugin name in `openapi-ts.config.ts`.
You do not install a standalone `@hey-api/sdk` npm package for this setup.

## Project layout

- `openapi/tasks.openapi.yaml`: source OpenAPI spec
- `openapi-ts.config.ts`: codegen config
- `src/generated/*`: generated client + sdk + zod schemas (committed)
- `src/server/mock-server.ts`: local mock API server
- `src/examples/*`: example usage (success + failure)
- `test/sdk-validation.test.ts`: smoke tests for validation behavior

## Prerequisites

- Node.js 20+
- npm

## Install

```bash
npm install
```

## Generate client

```bash
npm run generate
```

## Run examples

Run all demos (starts local server, executes success + failure scenarios):

```bash
npm run example:all
```

Or run manually in separate terminals:

```bash
npm run server
npm run example:success
npm run example:failure
```

## Run tests

```bash
npm test
```

## Expected behavior

- `example:success` returns valid responses from `/tasks` and `/tasks/{id}`.
- `example:success` also shows how to add a custom request header (`x-example-header`) via SDK call options.
- `example:failure` calls `/tasks/{id}/broken`, where the server returns an invalid payload.
- Generated SDK response validation uses Zod and throws for the invalid response.
