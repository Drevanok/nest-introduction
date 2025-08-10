import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';

// This filter catches all exceptions and formats the response
@Catch()
export class AllExceptionFilter implements ExceptionFilter {

  //identify the logger for this filter
  private readonly logger = new Logger(AllExceptionFilter.name);

  catch(exception: any, host: ArgumentsHost) { // exception is the error thrown and host is the context of the request
    const ctx = host.switchToHttp();

    const res = ctx.getResponse();
    const request = ctx.getRequest();

    //if the exception is an instance of HttpException, we can get the status and response
    //if not, we return a generic internal server error
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    //we log the error with the status and the message
    //if the exception is an instance of HttpException, we can get the response
    const msg =
      exception instanceof HttpException ? exception.getResponse() : exception;

    this.logger.error(`Status: ${status} Error: ${JSON.stringify(msg)}`);

    //return the response with the status, time, path and error msg
    res
      .status(status)
      .json({ time: new Date().toISOString(), path: request.url, error: msg });
  }
}
