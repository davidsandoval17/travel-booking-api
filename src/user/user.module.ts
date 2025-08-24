import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Rating } from 'src/rating/entities/rating.entity';
import { Order } from 'src/order/entities/order.entity';
import { Comment } from 'src/comment/entities/comment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Comment, Rating, Order])],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
