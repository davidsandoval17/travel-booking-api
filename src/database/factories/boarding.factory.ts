import { Boarding } from 'src/boarding/entities/boarding.entity';
import { setSeederFactory } from 'typeorm-extension';

export default setSeederFactory(Boarding, (faker) => {
  const boarding = new Boarding();
  boarding.name = faker.company.name();
  boarding.address = faker.location.streetAddress();
  boarding.reference = faker.location.secondaryAddress();
  boarding.coordinates = {
    lat: faker.location.latitude(),
    lng: faker.location.longitude(),
  };
  return boarding;
});
