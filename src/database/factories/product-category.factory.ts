import { ProductCategory } from 'src/product-category/entities/product-category.entity';
import { setSeederFactory } from 'typeorm-extension';

export default setSeederFactory(ProductCategory, (faker) => {
  const productCategory = new ProductCategory();
  productCategory.name = faker.commerce.department();
  productCategory.description = faker.commerce.productDescription();
  return productCategory;
});
