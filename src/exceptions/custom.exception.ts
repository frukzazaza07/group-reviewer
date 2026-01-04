import { HttpException, HttpStatus } from '@nestjs/common';

export class CustomException extends HttpException {
    constructor(
        public readonly errorCode: string,
        status: HttpStatus,
        public readonly errorDetails?: any,
        public readonly prefixI18n?: string
    ) {
        super(
            {
                errorCode,
                errorDetails: errorDetails || [],
                prefixI18n,
            },
            status,
        );
    }
}