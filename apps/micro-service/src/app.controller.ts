import { Body, Controller, Get, Param, Patch, Post, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(
    @Inject('USERS_SERVICE') private readonly usersClient: ClientProxy,
    @Inject('PRODUCTS_SERVICE') private readonly productsClient: ClientProxy,
  ) {}

  // --- USERS ENDPOINTS ---
  @Post('users/register')
  registerUser(@Body() createUserDto: any) {
    return this.usersClient.send({ cmd: 'register_user' }, createUserDto);
  }

  @Post('users/login')
  loginUser(@Body() loginUserDto: any) {
    return this.usersClient.send({ cmd: 'login_user' }, loginUserDto);
  }

  @Get('users/:id/profile')
  getUserProfile(@Param('id') id: string) {
    return this.usersClient.send({ cmd: 'get_user_profile' }, { userId: id });
  }

  // --- PRODUCTS ENDPOINTS ---
  @Post('products')
  createProduct(@Body() createProductDto: any) {
    return this.productsClient.send({ cmd: 'create_product' }, createProductDto);
  }

  @Get('products')
  getAllProducts() {
    return this.productsClient.send({ cmd: 'get_all_products' }, {});
  }

  @Get('products/:id')
  getProduct(@Param('id') id: string) {
    return this.productsClient.send({ cmd: 'get_product' }, { id });
  }

  @Patch('products/:id')
  updateProduct(@Param('id') id: string, @Body() updateData: any) {
    return this.productsClient.send({ cmd: 'update_product' }, { id, updateData });
  }
}
