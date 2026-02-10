import { Injectable, NotFoundException, BadRequestException, ServiceUnavailableException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { lastValueFrom } from 'rxjs';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order } from './entities/order.entity';

@Injectable()
export class OrdersService {
  private userServiceUrl: string;
  private productServiceUrl: string;

  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
    private httpService: HttpService,
    private configService: ConfigService,
  ) {
    this.userServiceUrl = this.configService.get<string>('USER_SERVICE_URL');
    this.productServiceUrl = this.configService.get<string>('PRODUCT_SERVICE_URL');
  }

  async create(createOrderDto: CreateOrderDto) {
    const { userId, productId, quantity } = createOrderDto;

    // 1. Validate User
    try {
      await lastValueFrom(this.httpService.get(`${this.userServiceUrl}/${userId}`));
    } catch (error) {
      if (error.response && error.response.status === 404) {
        throw new NotFoundException(`User with ID ${userId} not found`);
      }
      throw new ServiceUnavailableException('User Service is unavailable');
    }

    // 2. Validate Product and Check Stock
    let product;
    try {
      const response = await lastValueFrom(this.httpService.get(`${this.productServiceUrl}/${productId}`));
      product = response.data;
    } catch (error) {
      if (error.response && error.response.status === 404) {
        throw new NotFoundException(`Product with ID ${productId} not found`);
      }
      throw new ServiceUnavailableException('Product Service is unavailable');
    }

    if (product.stock < quantity) {
      throw new BadRequestException('Insufficient stock');
    }

    // 3. Reduce Stock
    try {
      await lastValueFrom(
        this.httpService.patch(`${this.productServiceUrl}/${productId}/stock`, {
          stockChange: -quantity,
        }),
      );
    } catch (error) {
      throw new InternalServerErrorException('Failed to reduce stock');
    }

    // 4. Create Order
    try {
      const order = this.ordersRepository.create({
        userId,
        productId,
        quantity,
        status: 'confirmed',
      });
      return await this.ordersRepository.save(order);
    } catch (error) {
      // Rollback Stock
      console.error('Order creation failed, rolling back stock...');
      try {
        await lastValueFrom(
          this.httpService.patch(`${this.productServiceUrl}/${productId}/stock`, {
            stockChange: quantity,
          }),
        );
      } catch (rollbackError) {
        console.error('CRITICAL: Stock rollback failed', rollbackError);
      }
      throw new InternalServerErrorException('Failed to create order');
    }
  }

  async findOne(id: string) {
    const order = await this.ordersRepository.findOneBy({ id });
    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }

    // Aggregate Data
    let user = null;
    let product = null;

    try {
      const userRes = await lastValueFrom(this.httpService.get(`${this.userServiceUrl}/${order.userId}`));
      user = userRes.data;
    } catch (e) {
      user = { id: order.userId, error: 'User info unavailable' };
    }

    try {
      const productRes = await lastValueFrom(this.httpService.get(`${this.productServiceUrl}/${order.productId}`));
      product = productRes.data;
    } catch (e) {
      product = { id: order.productId, error: 'Product info unavailable' };
    }

    return {
      ...order,
      user,
      product,
    };
  }
  
  findAll() {
    return this.ordersRepository.find();
  }
}
