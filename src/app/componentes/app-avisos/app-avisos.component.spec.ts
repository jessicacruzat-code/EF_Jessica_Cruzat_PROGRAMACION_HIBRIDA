import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { AppAvisosComponent } from './app-avisos.component';

describe('AppAvisosComponent', () => {
  let component: AppAvisosComponent;
  let fixture: ComponentFixture<AppAvisosComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [AppAvisosComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AppAvisosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
