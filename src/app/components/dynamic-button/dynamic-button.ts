import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule, NgStyle } from '@angular/common';


@Component({
  selector: 'app-dynamic-button',
  standalone: true,
  templateUrl: './dynamic-button.html',
  imports: [CommonModule,NgStyle],
  styleUrl: './dynamic-button.css'
})
export class DynamicButton {
  @Input() title: string = 'Button';
  @Input() color: string = '#000';
  @Input() width: string = '100px';
  @Input() height: string = '36px';
  @Output() action: EventEmitter<void> = new EventEmitter<void>();

  onClick() {
    this.action.emit();
  }
}
