/** An error whose message is meant for the visitor. All other errors are only logged. */
export class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string
  ) {
    super(message);
  }
}
