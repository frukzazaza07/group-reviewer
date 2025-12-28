import { Global, Module } from '@nestjs/common';
import { AuthModule } from './frontoffice/auth/auth.module';
import { DatabaseModule } from './database/database.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [AuthModule, DatabaseModule,
    ConfigModule.forRoot({
      isGlobal: true, // ใช้ได้ทั้งแอป ไม่ต้อง import ซ้ำ
    }),
  ],
  controllers: [],
  providers: [],
  exports: []
})
export class AppModule { }
