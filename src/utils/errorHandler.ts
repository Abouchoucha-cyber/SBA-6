export class ApiError extends Error {}

export function handleError(error: unknown): void {
  if (error instanceof ApiError) {
    console.log("API error:", error.message);
  } else {
    console.log("Something went wrong:", error);
  }
}