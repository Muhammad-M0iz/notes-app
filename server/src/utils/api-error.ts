class ApiError extends Error {
  public readonly success: boolean = false;
  public readonly data: null = null;

  constructor(
    public readonly statusCode: number,
    message: string = "something went wrong", 
    public readonly errors: any[] = [],
    stack: string = ""
  ) {
    super(message); 

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export default ApiError;