import { Resource } from 'src/resource/entities/resource.entity';
import { ResourceType } from 'src/resource/enum/resource-type.enum';
import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';

export default class ResourceSeeder implements Seeder {
  track?: boolean | undefined;
  async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<any> {
    console.log('Seeding resources...');
    const repository = dataSource.getRepository(Resource);
    await repository.insert([
      {
        title: 'Guía de viaje',
        description: 'Una guía completa para tu próximo destino.',
        url: 'https://example.com/guia-viaje.pdf',
        type: ResourceType.FILE,
      },
      {
        title: 'Video promocional',
        description: 'Un video que muestra los mejores destinos.',
        url: 'https://example.com/video-promocional.mp4',
        type: ResourceType.VIDEO,
      },
      {
        title: 'Imagen del destino',
        description: 'Una imagen hermosa de un destino popular.',
        url: 'https://example.com/imagen-destino.jpg',
        type: ResourceType.IMAGE,
      },
    ]);
    const resourceFactory = factoryManager.get(Resource);
    await resourceFactory.saveMany(5);
    console.log('Resources seeded... ✅');
  }
}
