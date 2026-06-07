import { GameSnapshot } from './types';

export class HistoryManager {
  private _stack: GameSnapshot[];
  private _index: number;

  constructor() {
    this._stack = [];
    this._index = -1;
  }

  push(snapshot: GameSnapshot): void {
    if (this._index < this._stack.length - 1) {
      this._stack = this._stack.slice(0, this._index + 1);
    }
    this._stack.push(snapshot);
    this._index = this._stack.length - 1;
  }

  undo(): GameSnapshot | null {
    if (!this.canUndo()) {
      return null;
    }
    this._index--;
    return this._stack[this._index];
  }

  redo(): GameSnapshot | null {
    if (!this.canRedo()) {
      return null;
    }
    this._index++;
    return this._stack[this._index];
  }

  canUndo(): boolean {
    return this._index > 0;
  }

  canRedo(): boolean {
    return this._index < this._stack.length - 1;
  }

  clear(): void {
    this._stack = [];
    this._index = -1;
  }

  get current(): GameSnapshot | null {
    if (this._index < 0 || this._index >= this._stack.length) {
      return null;
    }
    return this._stack[this._index];
  }
}
