import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { SignupUserDto } from "src/auth/dto/signup.dto";
import { User } from "src/schemas/user.schema";

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}
  async findUserByEmail(email: string): Promise<boolean> {
    const user = await this.userModel.findOne({ email }).exec();
    if (user) return true;
    return false;
  }

  async createUser(user: SignupUserDto): Promise<User> {
    const createdUser = new this.userModel(user);
    await createdUser.save();
    return createdUser;
  }
}
