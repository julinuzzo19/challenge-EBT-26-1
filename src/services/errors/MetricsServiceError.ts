export class MetricsServiceError extends Error {
  constructor(
    message: string,
    public details?: unknown,
  ) {
    super(message);
    this.name = "MetricsServiceError";
  }
}
