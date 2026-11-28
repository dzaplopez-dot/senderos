import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class Config {
  private readonly betaSignal = signal(false);

  readonly beta = this.betaSignal.asReadonly();

  activarBeta(): void {
    this.betaSignal.set(true);
  }

  desactivarBeta(): void {
    this.betaSignal.set(false);
  }
}
