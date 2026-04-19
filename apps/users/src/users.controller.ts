import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @MessagePattern({ cmd: 'register_user' })
  register(@Payload() createUserDto: CreateUserDto) {
    return this.usersService.register(createUserDto);
  }

  @MessagePattern({ cmd: 'login_user' })
  login(@Payload() loginUserDto: LoginUserDto) {
    return this.usersService.login(loginUserDto);
  }

  @MessagePattern({ cmd: 'get_user_profile' })
  getProfile(@Payload() data: { userId: string }) {
    return this.usersService.getProfile(data.userId);
  }
}
