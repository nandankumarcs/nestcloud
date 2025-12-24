import { Body, Controller, Logger, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {

  constructor(private readonly authService: AuthService) {}  

  @Post('google')
  async googleLogin (@Body('token') token: string) {
    Logger.log("token is ", token);
    const googleUser = this.authService.verifyGoogleToken(token);

    Logger.log(googleUser);

    return {
      user: googleUser,
    }
  }
}
