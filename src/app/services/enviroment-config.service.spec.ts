import { TestBed } from '@angular/core/testing';

import { EnviromentConfigService } from './enviroment-config.service';

describe('EnviromentConfigService', () => {
  let service: EnviromentConfigService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EnviromentConfigService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
