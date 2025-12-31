import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CustomApiResponseDto } from '../dtos/api-response.dto';
import { I18nContext } from 'nestjs-i18n';

@Injectable()
export class CustomResponseInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const i18n = I18nContext.current(context);
        return next.handle().pipe(
            map((data) => {
                // 'data' คือค่าที่ return ออกมาจาก Controller Method
                return new CustomApiResponseDto({
                    statusCode: '000001', // Success Code
                    data: data,
                    errorDetails: null,
                    i18nContext: i18n,
                });
            }),
        );
    }
}