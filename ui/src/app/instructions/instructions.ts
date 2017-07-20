import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-instructions',
  templateUrl: './instructions.html',
  styleUrls: ['./instructions.scss']
})
export class InstructionsComponent {

  // @Output() guidanceChange = new EventEmitter<string>();

  // private _guidance: string = 
  // `<h1>Hello! Welcome to the Storyboard Generator</h1>`;

  // public get guidance(): string {
  //   return this._guidance;
  // }

  // public set guidance(guidance: string) {
  //   this._guidance = guidance;
  //   this.guidanceChange.emit(this._guidance);
  // }

}
