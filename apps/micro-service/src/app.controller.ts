import { Body, Controller, Get, Param, Post, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Controller('users')
export class AppController {
  constructor(
    @Inject('USERS_SERVICE') private readonly usersClient: ClientProxy,
  ) {}

  @Post('register')
  registerUser(@Body() createUserDto: any) {
    return this.usersClient.send({ cmd: 'register_user' }, createUserDto);
  }

  @Post('login')
  loginUser(@Body() loginUserDto: any) {
    return this.usersClient.send({ cmd: 'login_user' }, loginUserDto);
  }

  @Get(':id/profile')
  getUserProfile(@Param('id') id: string) {
    return this.usersClient.send({ cmd: 'get_user_profile' }, { userId: id });
  }
}
