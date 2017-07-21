/*
 * Copyright (c) 2016 VMware, Inc. All Rights Reserved.
 * This software is released under MIT license.
 * The full license information can be found in LICENSE in the root directory of this project.
 */

import { Component, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { StoryboardApi, Storyboard } from '../api/storyboard.api';
import { Subscription } from 'rxjs/Rx';

@Component({
    styleUrls: ['./home.component.scss'],
    templateUrl: './home.component.html',
})
export class HomeComponent implements OnDestroy {

  public storyboard: Storyboard;

  private _story: string;

  private paramsSubscription: Subscription;

  constructor(
    private api: StoryboardApi,
    private router: Router,
    private activeRoute: ActivatedRoute,
    private cd: ChangeDetectorRef
  ) {
    // Load the query params and update the story if it's been passed in
    this.paramsSubscription = this.activeRoute.queryParams.subscribe(params => {
      if (params.story) {
        console.log('params load:', params.story);
        this.story = atob(params.story);
        console.log('-- story:', this.story);
      }
    });

//     this.story = `
// #Title
// Richard:words`;

  }

  /** renders the current story into a storyboard */
  public renderStory() {
    if (this.story) {
      this.api.render(this._story)
        .then(storyboard => {
          if (storyboard.panels.length > 0) {
            this.storyboard = storyboard;
          }
        });
    }
  }

  public ngOnDestroy() {
    if (this.paramsSubscription) {
      this.paramsSubscription.unsubscribe();
    }
  }

  public get story(): string {
    return this._story;
  }

  public set story(story: string) {
    if (!story) {
      console.log('undef story');
      return;
    }
    console.log('set story:', story);
    this._story = story;

    // Render the updated story
    this.renderStory();

    // Update router state with new story
    this.router.navigate([''], {
      relativeTo: this.activeRoute,
      queryParams: { story: btoa(story) },
      replaceUrl: true
    });
  }

  /** Generates a tinyurl for the current state of the storyboard */
  public generateTinyUrl() {
    const thisUrl = window.location;
    console.log('thisUrl:', thisUrl);
    const tinyUrl = `http://url.vmware.com/?url=${thisUrl}`;
    console.log('tinyUrl:', tinyUrl);

    window.open(tinyUrl, '_blank');
    // return urlTree;
  }


}
