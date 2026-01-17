import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectNews } from './select-news';

describe('SelectNews', () => {
  let component: SelectNews;
  let fixture: ComponentFixture<SelectNews>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectNews]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectNews);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
