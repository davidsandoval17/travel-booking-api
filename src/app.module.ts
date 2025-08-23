import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { ResourceModule } from './resource/resource.module';
import { RatingModule } from './rating/rating.module';
import { CommentModule } from './comment/comment.module';
import { BoardingModule } from './boarding/boarding.module';
import { MobilityModule } from './mobility/mobility.module';
import { ProductCategoryModule } from './product-category/product-category.module';
import { ProductModule } from './product/product.module';
import { ScheduledDepartureModule } from './scheduled-departure/scheduled-departure.module';
import { OrderModule } from './order/order.module';
import { OrderDetailModule } from './order-detail/order-detail.module';

@Module({
  imports: [
    UserModule,
    ResourceModule,
    RatingModule,
    CommentModule,
    BoardingModule,
    MobilityModule,
    ProductCategoryModule,
    ProductModule,
    ScheduledDepartureModule,
    OrderModule,
    OrderDetailModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
