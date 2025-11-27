import { Test, TestingModule } from '@nestjs/testing';
import { mascotasservice } from './mascotasservice';
describe('AuthService', () => {
  let service: mascotasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [mascotasservice],
    }).compile();

    service = module.get<mascotasService>(mascotasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
