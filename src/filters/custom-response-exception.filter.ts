import { ArgumentsHost, Catch, HttpException } from '@nestjs/common';
import {
  I18nContext,
  I18nValidationException,
  I18nValidationExceptionFilter,
} from 'nestjs-i18n';
import {
  ApiResponseType,
  CustomApiResponseDto,
} from '../dtos/api-response.dto';
import { Response } from 'express';
import { ValidationError } from 'class-validator';
import { CustomException } from 'src/exceptions/custom.exception';

@Catch()
export class CustomResponseExceptionFilter extends I18nValidationExceptionFilter {
  override catch(exception: any, host: ArgumentsHost): any {
    const i18n = I18nContext.current(host);
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const errors = exception.errors;

    if (exception instanceof Error && !(exception instanceof HttpException)) {
      console.log(exception);
      const _customApiResponseDto = new CustomApiResponseDto({
        statusCode: '000500',
        i18nContext: i18n,
      });
      const apiResponse = _customApiResponseDto.getResponse();
      return response.status(500).json(apiResponse);
    }

    const status = exception.getStatus();
    let apiResponseType: Partial<ApiResponseType> = {};
    if (exception instanceof I18nValidationException) {
      apiResponseType.errorDetails = this.formatErrors(errors, i18n);
      apiResponseType.statusCode = '000400';
    } else if (exception instanceof HttpException) {
      const resException = exception.getResponse() as CustomException;
      apiResponseType.statusCode =
        resException?.message || resException.errorCode;
      apiResponseType.errorDetails = resException?.errorDetails || [];
      apiResponseType.prefixI18n = resException?.prefixI18n || undefined;
      if (status === 401) {
        apiResponseType.statusCode = '000411';
      }
    }
    const _customApiResponseDto = new CustomApiResponseDto({
      ...apiResponseType,
      i18nContext: i18n,
    });
    const apiResponse = _customApiResponseDto.getResponse();
    return response.status(status).json(apiResponse);
  }

  private formatErrors(
    errors: ValidationError[],
    i18n: any,
    parentPath = '',
  ): any[] {
    let results: any[] = [];

    for (const error of errors) {
      const currentPath = parentPath
        ? `${parentPath}.${error.property}`
        : error.property;

      if (error.constraints) {
        const translatedMessages = Object.values(error.constraints).map(
          (msg) => {
            const [key, argsString] = msg.split('|');
            const args = argsString ? JSON.parse(argsString) : {};
            return i18n ? i18n.t(key, { args }) : msg;
          },
        );

        results.push({
          field: currentPath,
          errors: translatedMessages,
        });
      }

      if (error.children && error.children.length > 0) {
        const childErrors = this.formatErrors(
          error.children,
          i18n,
          currentPath,
        );
        results = [...results, ...childErrors];
      }
    }

    return results;
  }
}
