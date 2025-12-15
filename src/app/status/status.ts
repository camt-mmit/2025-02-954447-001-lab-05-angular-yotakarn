import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-status',
  imports: [],
  templateUrl: './status.html',
  styleUrl: './status.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Status {
  currentDate = new Date();
  userAgent = '';
  languages: readonly string[] = [];
  cookieEnabled = false;
  logicalProcessors = 0;
  maxTouchPoints = 0;

  ngOnInit(): void {
    this.userAgent = navigator.userAgent;
    this.languages = navigator.languages;
    this.cookieEnabled = navigator.cookieEnabled;

    this.logicalProcessors = navigator.hardwareConcurrency;

    this.maxTouchPoints = navigator.maxTouchPoints;
  }
}
