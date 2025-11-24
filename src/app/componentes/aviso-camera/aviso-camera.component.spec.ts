import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { AvisoCameraComponent } from './aviso-camera.component';

describe('AvisoCameraComponent', () => {
  let component: AvisoCameraComponent;
  let fixture: ComponentFixture<AvisoCameraComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [AvisoCameraComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AvisoCameraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
