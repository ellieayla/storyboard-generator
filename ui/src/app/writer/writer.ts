import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-writer',
  templateUrl: './writer.html',
  styleUrls: ['./writer.scss']
})
export class WriterComponent {

  @Output() storyChange = new EventEmitter<string>();

  private _story: string = `ROOM A (computer)
Mark: (confused)
Narrator: Mark is very confused
`;

  public get story(): string {
    return this._story;
  }

  public set story(story: string) {
    this._story = story;
    this.storyChange.emit(this._story);
  }

}
