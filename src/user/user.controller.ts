import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from "@nestjs/common";
import { UserService } from "./user.service";
import { RoleGuard } from "../guards/role.guard";

@Controller("users")
export class UserController {
  constructor(private userService: UserService) {}
  @Get("")
  async getAllUsers() {
    return this.userService.getAllUsers();
  }

  @Get(":id")
  async findUserById(@Param("id") id: string) {
    return this.userService.findUserById(id);
  }

  @Delete(":id")
  @UseGuards(RoleGuard)
  async deleteUserById(@Param("id") id: string) {
    return this.userService.deleteUserById(id);
  }
}
