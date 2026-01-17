import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArticleCreates } from './article-creates';

describe('ArticleCreates', () => {
  let component: ArticleCreates;
  let fixture: ComponentFixture<ArticleCreates>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArticleCreates]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArticleCreates);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
