import { Rating } from 'src/rating/entities/rating.entity';
import { setSeederFactory } from 'typeorm-extension';

export default setSeederFactory(Rating, (faker) => {
  const rating = new Rating();
  rating.score = faker.number.int({ min: 1, max: 5 });
  return rating;
});
