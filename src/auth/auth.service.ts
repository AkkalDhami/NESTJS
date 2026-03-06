import { Injectable } from "@nestjs/common";
import { SignupUserDto } from "./dto/signup.dto";

@Injectable()
export class AuthService {
  signupUser(signupDto: SignupUserDto) {
    console.log(signupDto);

    return signupDto;
  }
}
