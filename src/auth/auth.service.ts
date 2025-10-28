import { BadRequestException, Global, Injectable } from '@nestjs/common';
import { authDto } from './dto';
import * as argon from 'argon2';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from 'src/user/user.schema';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Global()
@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private usermodel: Model<UserDocument>,
    private jwt: JwtService,
    private configService: ConfigService,
  ) {}

  async signup(dto: authDto) {
    const existingUser = await this.usermodel.findOne({ email: dto.email });
    if (existingUser) throw new BadRequestException('User already exist');
    const hash = await argon.hash(dto.password);
    const data = new this.usermodel({
      email: dto.email,
      password: hash,
    });
    return data.save();
  }

  async signin(dto: authDto) {
    const user = await this.usermodel.findOne({ email: dto.email });
    if (!user) throw new BadRequestException('email not found');

    const pwCheck = await argon.verify(user.password, dto.password);
    if (!pwCheck) throw new BadRequestException('incorrect password');

    return this.signToken(user.id, user.email);
  }

  async signToken(userId: string, email: string): Promise<{ Access_Token: string }> {
    const payload = { userId, email };

    const secret = this.configService.get('JWT_SECRET');

    const token = this.jwt.sign(payload, { expiresIn: '15m', secret: secret });

    return { Access_Token: token };
  }
}
