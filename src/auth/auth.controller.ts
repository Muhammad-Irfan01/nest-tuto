import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { authDto } from './dto';

@Controller('auth')
export class AuthController {
  constructor(private authservice: AuthService) {}

  @Post('signup')
  signup(@Body() dto: authDto) {
    return this.authservice.signup(dto);
  }

  @Post('signin')
  signin(@Body() dto: authDto) {
    return this.authservice.signin(dto);
  }
}
