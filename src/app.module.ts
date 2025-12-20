import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookCategoryModule } from './book-category/book-category.module';
import { BookModule } from './book/book.module';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5444,
      username: 'user_nest',
      password: 'pass_nest_99',
      database: 'bookstore_dev',
      autoLoadEntities: true,
      synchronize: true, // สร้าง Table อัตโนมัติ
    }),
    BookCategoryModule,
    BookModule,
    UsersModule,
  ],
})
export class AppModule {}