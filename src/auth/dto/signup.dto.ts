import {
  IsEmail,
  IsNotEmpty,
  IsString,
  IsStrongPassword,
  MaxLength,
  MinLength,
} from "class-validator";

export class SignupUserDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(3, {
    message: "Name must be at least 3 characters long",
  })
  @MaxLength(20, {
    message: "Name must be at most 20 characters long",
  })
  name: string | undefined;
  @IsNotEmpty()
  @IsEmail()
  email!: string;

  @IsString()
  @IsStrongPassword({
    minLength: 6,
    minLowercase: 1,
    minUppercase: 1,
    minNumbers: 1,
    minSymbols: 1,
  })
  password!: string;
  role?: "user" | "admin";
}
