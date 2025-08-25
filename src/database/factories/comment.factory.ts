import { Comment } from 'src/comment/entities/comment.entity';
import { setSeederFactory } from 'typeorm-extension';

export default setSeederFactory(Comment, (faker) => {
  const comment = new Comment();
  comment.content = faker.lorem.sentence();
  return comment;
});
