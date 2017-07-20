
import { Injectable } from '@angular/core';
import { Http } from '@angular/http';

export enum Position {
  LEFT, RIGHT, CENTER
}

export abstract class PanelElement {
  url: string;
}

export class TextActor extends PanelElement {
  text: string;
}

export class Actor extends PanelElement {
  position: Position;
  type?: string;
  children?: Actor[];
}

export class Panel {
  background?: PanelElement;
  actors?: Actor[];
  caption?: string;
}

export class Storyboard {
  title: string;
  panels: Panel[];
}

@Injectable()
export class StoryboardApi {

  constructor(
    private http: Http
  ) {}

  public render(input: any): Promise<Storyboard> {

    // TODO: call api

    return Promise.resolve({
      title: 'The Power of Love',
      panels: [{
        background: {
          url: '/assets/ComputerScreenFront.png'
        },
        actors: [{
          url: '/assets/MarkScratchingHead.png',
          position: Position.LEFT
        }],
        caption: 'Mark is very confused'
      }, {
        background: {
          url: '/assets/ComputerScreenFront.png'
        },
        actors: [{
          url: '/assets/SarahNeutral.png',
          position: Position.RIGHT
        }],
        caption: 'Sarah is happy!'
      }, {
        background: {
          url: '/assets/ComputerScreenFront.png'
        },
        actors: [{
          url: '/assets/EthanBack.png',
          position: Position.CENTER
        }],
        caption: 'Ethan is actually doing work...'
      }]
    });
  }
}
