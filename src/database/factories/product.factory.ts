import { Product } from 'src/product/entities/product.entity';
import { ProductType } from 'src/product/enum/product-type.enum';
import { setSeederFactory } from 'typeorm-extension';

export default setSeederFactory(Product, (faker) => {
  const product = new Product();
  product.name = faker.commerce.productName();
  product.description = faker.commerce.productDescription();
  product.price = faker.commerce.price({ min: 54, max: 325 });
  product.discountAmount = faker.datatype.boolean()
    ? faker.commerce.price({ min: 10, max: 50 })
    : null;
  product.type = faker.helpers.arrayElement([
    ProductType.TOUR,
    ProductType.TRAVEL_PACKAGE,
  ]);
  return product;
});
