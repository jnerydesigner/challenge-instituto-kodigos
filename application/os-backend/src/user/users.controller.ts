import { Body, Controller, Get, Post } from "@nestjs/common";
import { UsersService } from "./users.service";
import { type UserCreteDto } from "./dtos/user-create.dto";

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }
    @Get()
    findAll() {
        return this.usersService.findAll();
    }

    @Post()
    createUser(@Body() body: UserCreteDto) {
        return this.usersService.create(body);
    }
}
