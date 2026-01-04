import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { I18nValidationPipe } from 'nestjs-i18n';
import { CustomResponseExceptionFilter } from './filters/custom-response-exception.filter';
import { CustomResponseInterceptor } from './interceptors/custom-response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new I18nValidationPipe({
      whitelist: true, // ลบ field ที่ไม่ได้อยู่ใน DTO
      // forbidNonWhitelisted: true, // throw error ถ้ามี field แปลก
      transform: true, // auto transform payload → DTO
      transformOptions: {
        // enableImplicitConversion: true, // string → number / booleany
      },
    }),
  );

  app.useGlobalFilters(new CustomResponseExceptionFilter());
  app.useGlobalInterceptors(new CustomResponseInterceptor());

  const config = new DocumentBuilder()
    .setTitle('Group Reviewer API')
    .setDescription('')
    .setVersion('1.0')
    .addTag('Group Reviewer')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Enter JWT token',
        in: 'header',
      },
      'accessToken',
    )
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(process.env.APP_PORT ?? 3000);
}
bootstrap();
