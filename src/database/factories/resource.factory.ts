import { Resource } from 'src/resource/entities/resource.entity';
import { ResourceType } from 'src/resource/enum/resource-type.enum';
import { setSeederFactory } from 'typeorm-extension';

export default setSeederFactory(Resource, (faker) => {
  const resource = new Resource();
  resource.title = faker.commerce.productName();
  resource.description = faker.commerce.productDescription();
  resource.url = faker.internet.url();
  resource.type = faker.helpers.arrayElement([
    ResourceType.FILE,
    ResourceType.IMAGE,
    ResourceType.VIDEO,
  ]);
  return resource;
});
