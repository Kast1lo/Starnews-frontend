import { TestBed } from '@angular/core/testing';

import { ParseNews } from './parse-news';

describe('ParseNews', () => {
  let service: ParseNews;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ParseNews);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
