import { Mobility } from 'src/mobility/entities/mobility.entity';
import { MobilityType } from 'src/mobility/enums/movility-type.enum';
import { setSeederFactory } from 'typeorm-extension';

export default setSeederFactory(Mobility, (faker) => {
  const mobility = new Mobility();
  mobility.name = faker.commerce.productName();
  mobility.seatNumber = faker.number.int({ min: 10, max: 60 });
  mobility.type = faker.helpers.arrayElement([
    MobilityType.BUS,
    MobilityType.MINIVAN,
  ]);
  return mobility;
});
