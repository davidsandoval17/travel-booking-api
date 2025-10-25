import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from 'src/app.module';
import { App } from 'supertest/types';

describe('Admin E2E Tests', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('should register a new product', () => {
    // iniciar sesión como administrador
    // obtener productos y acategorías
    // agregar una nueva categoría
    // agregar una nueva imagen
    // agregar un nuevo producto
    // agregar una salida programada
    // verificar que la imagen, el producto, la categoría y la salida programada fueron creados
  });
});
