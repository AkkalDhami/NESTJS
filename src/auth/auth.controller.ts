import { Body, Controller, Post } from "@nestjs/common";
import { SignupUserDto } from "./dto/signup.dto";
import { SigninUserDto } from "./dto/signin.dto";
import { AuthService } from "./auth.service";

@Controller("auth")
export class AuthController {
  constructor(private authService: AuthService) {}
  @Post("signup")
  async signup(@Body() signupDto: SignupUserDto) {
    return this.authService.signupUser(signupDto);
  }

  @Post("signin")
  signin(@Body() signinDto: SigninUserDto) {
    return signinDto;
  }
}
