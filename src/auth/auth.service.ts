import { ConflictException, HttpStatus, Injectable } from "@nestjs/common";
import { SignupUserDto } from "./dto/signup.dto";
import { UserService } from "src/user/user.service";
import bcrypt from "bcryptjs";

@Injectable()
export class AuthService {
  constructor(private userService: UserService) {}

  async signupUser(signupDto: SignupUserDto) {
    const isEmailAlreadyExist = await this.userService.findUserByEmail(
      signupDto.email,
    );

    if (isEmailAlreadyExist) {
      throw new ConflictException("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(signupDto.password, 10);

    const user = await this.userService.createUser({
      ...signupDto,
      password: hashedPassword,
    });
    console.log(user);
    return {
      status: "success",
      message: "User registered successfully",
      statusCode: HttpStatus.CREATED,
      data: {
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}
