import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  @Input() abc!: number;
  @Input() xyz!: string;
  @Input() mny!: boolean;
  @Output() trigger: EventEmitter<number> = new EventEmitter();

  ngOnInit() {
    console.log('abc', this.abc);
  }

  plus() {
    if (this.abc) {
      this.trigger.emit(++this.abc)
    }
  }
}
