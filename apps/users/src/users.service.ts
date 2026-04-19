import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { RpcException } from '@nestjs/microservices';
import * as bcrypt from 'bcrypt';
import { ObjectId } from 'mongodb';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: MongoRepository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async register(createUserDto: CreateUserDto) {
    const { email, password, firstName, lastName } = createUserDto;
    
    // Check if user exists
    const existingUser = await this.userRepository.findOneBy({ email });
    if (existingUser) {
      throw new RpcException({ status: 409, message: 'Email already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Save user
    const user = this.userRepository.create({
      email,
      passwordHash,
      firstName,
      lastName,
      role: 'user',
    });
    
    await this.userRepository.save(user);
    
    return { 
      message: 'User registered successfully', 
      userId: user._id.toString() 
    };
  }

  async login(loginUserDto: LoginUserDto) {
    const { email, password } = loginUserDto;
    
    const user = await this.userRepository.findOneBy({ email });
    if (!user) {
      throw new RpcException({ status: 401, message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      throw new RpcException({ status: 401, message: 'Invalid credentials' });
    }

    const payload = { sub: user._id.toString(), email: user.email, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async getProfile(userId: string) {
    let id: ObjectId;
    try {
      id = new ObjectId(userId);
    } catch (e) {
      throw new RpcException({ status: 400, message: 'Invalid user ID format' });
    }

    const user = await this.userRepository.findOneBy({ _id: id });
    if (!user) {
      throw new RpcException({ status: 404, message: 'User not found' });
    }
    
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...result } = user;
    return result;
  }
}
