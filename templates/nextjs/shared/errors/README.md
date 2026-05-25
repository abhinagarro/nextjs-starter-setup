# Enterprise Error Handling

Centralized enterprise-grade error handling system.

## Features

- Typed Errors
- API Error Normalization
- Error Codes
- Logger Support
- Monitoring Ready

## Usage

```ts
try {
  await getUsers();
} catch (error) {
  handleApiError(error);
}
```