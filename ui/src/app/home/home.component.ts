/*
 * Copyright (c) 2016 VMware, Inc. All Rights Reserved.
 * This software is released under MIT license.
 * The full license information can be found in LICENSE in the root directory of this project.
 */

import { Component } from "@angular/core";
import { StoryboardApi, Storyboard } from '../api/storyboard.api';

@Component({
    styleUrls: ['./home.component.scss'],
    templateUrl: './home.component.html',
})
export class HomeComponent {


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
