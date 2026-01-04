import { ApiProperty } from "@nestjs/swagger";
import { I18nContext } from "nestjs-i18n";

export interface ApiResponseType<TData = any, TError = any> {
    httpStatus: number;
    status: number;
    statusCode: string; // เปลี่ยนจาก number เป็น string เพราะคุณใช้ '000001'
    message: string;
    data: TData | null;
    errorDetails: TError | null;
    i18nContext?: I18nContext
    prefixI18n?: string
}

export class CustomApiResponseDto<TData = any, TError = any> implements ApiResponseType {
    @ApiProperty({ example: 200 })
    httpStatus: number = 200;
    @ApiProperty({ example: 200 })
    status: number = 200;
    @ApiProperty({ example: '000001' })
    statusCode: string = '000001';
    @ApiProperty({ example: '' })
    message: string = '';
    @ApiProperty({ required: false, nullable: true })
    data: TData | null = null;
    @ApiProperty({ required: false, nullable: true })
    errorDetails: TError | null = null;

    constructor(payload?: Partial<ApiResponseType<TData, TError>>) {
        const code = payload?.statusCode || '000001';
        const responseData = this.getResponseByStatusCode(code, payload?.i18nContext, payload?.prefixI18n);
        Object.assign(this, {
            ...responseData,
            data: payload?.data ?? null,
            errorDetails: payload?.errorDetails ?? null
        });
    }

    getResponse() {
        return {
            httpStatus: this.httpStatus,
            status: this.status,
            statusCode: this.statusCode,
            message: this.message,
            data: this.data,
            errorDetails: this.errorDetails,
        }
    }

    protected getResponseByStatusCode(code: string, i18nContext?: I18nContext, prefixI18n: string | undefined = 'master-message') {
        const responseMessage = i18nContext ? i18nContext.t(`${prefixI18n}.${code}`) : code
        const response: Record<string, any> = {
            '000001': {
                httpStatus: 200,
                status: 200,
                statusCode: '000001',
                message: responseMessage,
            },
            '000400': {
                httpStatus: 400,
                status: 400,
                statusCode: '000400',
                message: responseMessage,
            },
            '000401': {
                httpStatus: 401,
                status: 401,
                statusCode: '000401',
                message: responseMessage,
            },
            '000500': {
                httpStatus: 500,
                status: 500,
                statusCode: '000500',
                message: responseMessage,
            }
        };

        return response[code] || response['000500'];
    }
}