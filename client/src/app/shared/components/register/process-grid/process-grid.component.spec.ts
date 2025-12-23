import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcessGridComponent } from './process-grid.component';

describe('ProcessGridComponent', () => {
  let component: ProcessGridComponent;
  let fixture: ComponentFixture<ProcessGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProcessGridComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProcessGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
