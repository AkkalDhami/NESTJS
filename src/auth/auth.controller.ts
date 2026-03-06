/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Body, Controller, Post } from "@nestjs/common";
import { SignupUserDto } from "./dto/signup.dto";
import { SigninUserDto } from "./dto/signin.dto";
import { AuthService } from "./auth.service";
import bcrypt from "bcryptjs";

@Controller("auth")
export class AuthController {
  constructor(private authService: AuthService) {}
  @Post("signup")
  async signup(@Body() signupDto: SignupUserDto) {
    const hashedPassword = await bcrypt.hash(signupDto.password, 10);

    return this.authService.signupUser({
      ...signupDto,
      password: hashedPassword,
    });
  }

  @Post("signin")
  signin(@Body() signinDto: SigninUserDto) {
    return signinDto;
  }
}
