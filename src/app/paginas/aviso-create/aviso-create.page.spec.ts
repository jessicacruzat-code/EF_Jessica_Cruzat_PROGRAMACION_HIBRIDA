import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AvisoCreatePage } from './aviso-create.page';

describe('AvisoCreatePage', () => {
  let component: AvisoCreatePage;
  let fixture: ComponentFixture<AvisoCreatePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AvisoCreatePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
