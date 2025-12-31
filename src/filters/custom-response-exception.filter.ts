import { ArgumentsHost, Catch } from "@nestjs/common";
import { I18nContext, I18nValidationException, I18nValidationExceptionFilter } from "nestjs-i18n";
import { CustomApiResponseDto } from "../dtos/api-response.dto";
import { Response } from "express";
import { ValidationError } from "class-validator";
import { error } from "console";

@Catch(I18nValidationException) // ดักจับเฉพาะ Validation Error ของ i18n
export class CustomResponseExceptionFilter extends I18nValidationExceptionFilter {
    override catch(exception: I18nValidationException, host: ArgumentsHost): any {
        const i18n = I18nContext.current(host);
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const errors = exception.errors;

        const formattedErrors = this.formatErrors(errors, i18n)
        const status = exception.getStatus();
        const _customApiResponseDto = new CustomApiResponseDto({ errorDetails: formattedErrors, i18nContext: i18n })
        const apiResponse = _customApiResponseDto.getResponse()
        return response.status(status).json(apiResponse);

    }

    private formatErrors(errors: ValidationError[], i18n: any, parentPath = ''): any[] {
        let results: any[] = [];

        for (const error of errors) {
            const currentPath = parentPath ? `${parentPath}.${error.property}` : error.property;

            if (error.constraints) {
                const translatedMessages = Object.values(error.constraints).map((msg) => {
                    const [key, argsString] = msg.split('|');
                    const args = argsString ? JSON.parse(argsString) : {};
                    return i18n ? i18n.t(key, { args }) : msg;
                });

                results.push({
                    field: currentPath,
                    errors: translatedMessages,
                });
            }

            if (error.children && error.children.length > 0) {
                const childErrors = this.formatErrors(error.children, i18n, currentPath);
                results = [...results, ...childErrors];
            }
        }

        return results;
    }
}