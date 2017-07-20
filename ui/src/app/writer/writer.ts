import { Component, Output, EventEmitter, Input } from '@angular/core';

@Component({
  selector: 'app-writer',
  templateUrl: './writer.html',
  styleUrls: ['./writer.scss']
})
export class WriterComponent {

  @Output() storyChange = new EventEmitter<string>();

  private _story: string;

  public get story(): string {
    return this._story;
  }

  @Input()
  public set story(story: string) {
    this._story = story;
    this.storyChange.emit(this._story);
  }

}
