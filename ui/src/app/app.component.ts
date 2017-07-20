import { Component } from '@angular/core';
import { StoryboardApi, Storyboard } from './api/storyboard.api';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  public storyboard: Storyboard;

  constructor(
    private api: StoryboardApi
  ) {
    // TODO: Define input
    const input = '';
    this.api.render(input)
      .then(storyboard => {
        if (storyboard.panels.length > 0) {
          this.storyboard = storyboard;
        }
      });
  }
}
