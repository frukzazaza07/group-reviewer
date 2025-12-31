import { applyDecorators, Type } from '@nestjs/common';
import { ApiExtraModels, ApiOkResponse, getSchemaPath } from '@nestjs/swagger';
import { CustomApiResponseDto } from 'src/dtos/api-response.dto';

export const ApiSuccessResponse = <TModel extends Type<any>>(model: TModel, isArray = false) => {
    return applyDecorators(
        // 1. บอก Swagger ให้รู้จัก Model ทั้งตัวหุ้มและตัวข้อมูลข้างใน
        ApiExtraModels(CustomApiResponseDto, model),
        ApiOkResponse({
            schema: {
                allOf: [
                    { $ref: getSchemaPath(CustomApiResponseDto) },
                    {
                        properties: {
                            data: isArray
                                ? { type: 'array', items: { $ref: getSchemaPath(model) } }
                                : { $ref: getSchemaPath(model) },
                        },
                    },
                ],
            },
        }),
    );
};