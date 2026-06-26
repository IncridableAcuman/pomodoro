import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, transition, animate } from '@angular/animations';

type TimerMode = 'pomodoro' | 'short' | 'long';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  animations: [
    trigger('bgChange', [
      state('pomodoro', style({ 'background-color': '#7f1d1d' })),
      state('short', style({ 'background-color': '#064e3b' })),   
      state('long', style({ 'background-color': '#0c4a6e' })),    
      transition('* <=> *', [animate('0.5s ease-in-out')])
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.5s cubic-bezier(0.4, 0, 0.2, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class App implements OnInit, OnDestroy {
  mode: TimerMode = 'pomodoro';
  timeLeft: number = 25 * 60;
  totalSeconds: number = 25 * 60;
  timerId: any = null;
  isRunning: boolean = false;

  config = {
    pomodoro: 25,
    short: 5,
    long: 15
  };

  // ChangeDetectorRef ni constructor orqali loyihaga qo'shamiz
  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.setMode('pomodoro');
  }

  setMode(newMode: TimerMode) {
    this.stopTimer();
    this.mode = newMode;
    this.timeLeft = this.config[newMode] * 60;
    this.totalSeconds = this.timeLeft;
    this.cdr.detectChanges(); // O'zgarishni darhol aks ettirish
  }

  toggleTimer() {
    if (this.isRunning) {
      this.stopTimer();
    } else {
      this.startTimer();
    }
  }

  startTimer() {
    if (this.timerId) return;
    this.isRunning = true;
    
    this.timerId = setInterval(() => {
      if (this.timeLeft > 0) {
        this.timeLeft--;
        this.cdr.detectChanges(); // Har soniyada vaqt o'zgarganini Angular-ga bildirish!
      } else {
        this.handleTimerFinished();
      }
    }, 1000);
    this.cdr.detectChanges();
  }

  stopTimer() {
    this.isRunning = false;
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    this.cdr.detectChanges();
  }

  resetTimer() {
    this.setMode(this.mode);
  }

  handleTimerFinished() {
    this.stopTimer();
    alert(`${this.mode.toUpperCase()} vaqti tugadi!`);
  }

  get formattedTime(): string {
    const minutes = Math.floor(this.timeLeft / 60);
    const seconds = this.timeLeft % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  get strokeDashoffset(): number {
    const circumference = 816.814;
    if (this.totalSeconds === 0) return 0;
    const progress = this.timeLeft / this.totalSeconds;
    return circumference * (1 - progress);
  }

  ngOnDestroy() {
    this.stopTimer();
  }
}