import { Controller, Get, UseGuards } from '@nestjs/common';
import { GetUser } from 'src/auth/decorator/get-user.decorator';
import { User } from './user.schema';
import { jwtGuard } from 'src/auth/guard';

@UseGuards(jwtGuard)
@Controller('user')
export class userController {
  @Get('me')
  getme(@GetUser() user: User) {
    console.log(user);
    return 'Its me';
  }
}
