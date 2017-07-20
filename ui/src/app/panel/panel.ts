import { Component, Input, OnChanges } from '@angular/core';
import { StoryboardApi, Panel, Actor } from '../api/storyboard.api';

/**
 * Root level component for the Alerts page.
 */
@Component({
  selector: 'app-panel',
  templateUrl: './panel.html',
  styleUrls: ['./panel.scss']
})
export class PanelComponent implements OnChanges {

  @Input() public panel: Panel;

  actors: Actor[];
  images: string[] = [];

  public ngOnChanges(changes) {
    if (changes.panel) {
      this.recalculate();
    }
  }

  /** Recalculate any necessary panel properies */
  private recalculate() {
    if (!this.panel) {
      return;
    }

    this.images.push(this.panel.background.url);
    this.images.push(... this.panel.actors.map(a => a.url));
    console.log('images:', this.images);
  }
}
