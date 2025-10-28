import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { BookMarkModule } from './bookmark/bookmark.module';
import { MongooseModule } from '@nestjs/mongoose';
import { AppService } from './app.service';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    JwtModule,
    AuthModule,
    UserModule,
    BookMarkModule,
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(
      'mongodb+srv://muhammad5919074:xsP2ruS6J9tADaYw@cluster0.ulrcdxi.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0',
      {
        connectionFactory: (connection) => {
          connection.on('connected', () => {
            console.log('DB Connected');
          });
          connection.on('err', (err) => {
            console.log('Error to connect DB', err);
          });
          connection.on('disconnected', () => {
            console.log('DB Disconnected');
          });
          return connection;
        },
      },
    ),
  ],
  providers: [AppService],
})
export class AppModule {}
