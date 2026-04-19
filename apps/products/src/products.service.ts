import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { RpcException } from '@nestjs/microservices';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: MongoRepository<Product>,
  ) {}

  async create(createProductDto: CreateProductDto) {
    const product = this.productRepository.create(createProductDto);
    await this.productRepository.save(product);
    return product;
  }

  async findAll() {
    return this.productRepository.find();
  }

  async findOne(id: string) {
    let objectId: ObjectId;
    try {
      objectId = new ObjectId(id);
    } catch (e) {
      throw new RpcException({ status: 400, message: 'Invalid product ID' });
    }

    const product = await this.productRepository.findOneBy({ _id: objectId });
    if (!product) {
      throw new RpcException({ status: 404, message: 'Product not found' });
    }
    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    let objectId: ObjectId;
    try {
      objectId = new ObjectId(id);
    } catch (e) {
      throw new RpcException({ status: 400, message: 'Invalid product ID' });
    }

    const product = await this.productRepository.findOneBy({ _id: objectId });
    if (!product) {
      throw new RpcException({ status: 404, message: 'Product not found' });
    }

    Object.assign(product, updateProductDto);
    await this.productRepository.save(product);
    
    return product;
  }
}
