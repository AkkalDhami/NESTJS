import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { isValidObjectId, Model } from "mongoose";
import { SignupUserDto } from "../auth/dto/signup.dto";
import { User } from "../schemas/user.schema";
import { LoggerService } from "./user.logger";

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private readonly logger: LoggerService,
  ) {}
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

  async getAllUsers(): Promise<User[]> {
    const users = await this.userModel.find().exec();
    this.logger.log("Get all users");
    return users;
  }

  async findUserById(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException("Invalid user id");

    const user = await this.userModel.findById(id).exec();

    if (!user) throw new NotFoundException("User not found");

    return user;
  }

  async deleteUserById(id: string) {
    const user = await this.userModel.findByIdAndDelete(id).exec();
    return user;
  }
}
