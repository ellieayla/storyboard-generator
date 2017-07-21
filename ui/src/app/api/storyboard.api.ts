
import { Injectable } from '@angular/core';
import { Http } from '@angular/http';

export enum Position {
  LEFT, RIGHT, CENTER
}

export class Layer {
  url?: string;        // url for image
  position?: Position; // relative-to-parent position of layer
  type?: string;
  text?: string;       // for speech
  children?: Layer[];  // child layers
}

export class Panel {
  layer: Layer;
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

  public render(story: any): Promise<Storyboard> {

    // story-generator server endpoint
    const url = 'http://127.0.0.1:5000/render';

    return new Promise((resolve, reject) => {
      this.http.post(url, story)
        .subscribe(response => {
          console.log('RESPONSE:', response.json());
          resolve(response.json());
        });
    });

    // tslint:disable-next-line
    // return Promise.resolve({"title": "My First Story", "panels": [{"caption": "Is this thing on?", "layer": {"url": "/assets/ComputerScreenFront.png"}, "children": [{"url": "/assets/Bodies/Green Body.png"}]}]});

    // return Promise.resolve({
    //   title: 'The Power of Love',
    //   panels: [{
    //     layer: {
    //       url: '/assets/ComputerScreenFront.png',
    //       children: [{
    //         text: 'hello world',
    //         position: Position.LEFT
    //       }, {
    //         url: '/assets/Bodies/Green Body.png',
    //         position: Position.RIGHT,
    //         children: [{
    //           url: '/assets/Heads/Bronze Head.png',
    //         }, {
    //           url: '/assets/Faces/Confused Face.png',
    //         }, {
    //           url: '/assets/Accessories/Mustache 2.png',
    //         }, {
    //           url: '/assets/Accessories/Glasses.png',
    //         }, {
    //           url: '/assets/Arms/Whatever Arms.png',
    //         }]
    //       }]
    //     },
    //     caption: 'test'
    //   }, {
    //     layer: {
    //       url: '/assets/ComputerScreenFront.png',
    //       children: [{
    //         url: '/assets/Bodies/Violet Body.png',
    //         position: Position.LEFT,
    //         children: [{
    //           url: '/assets/Heads/Pale Head.png',
    //         }, {
    //           url: '/assets/Faces/Sad Face.png',
    //         }, {
    //           url: '/assets/Accessories/Yellow Bow.png',
    //         }, {
    //           url: '/assets/Arms/Talking Arms.png',
    //         }]
    //       }]
    //     },
    //     caption: 'Mark is very confused'
    //   }, {
    //     layer: {
    //       url: '/assets/ComputerScreenFront.png',
    //       children: [{
    //         url: '/assets/Bodies/Orange Body.png',
    //         position: Position.CENTER,
    //         children: [{
    //           url: '/assets/Heads/Medium Head.png',
    //         }, {
    //           url: '/assets/Faces/Happy Face.png',
    //         }, {
    //           url: '/assets/Arms/Raised Arms.png',
    //         }, {
    //           url: '/assets/Accessories/Blue Tie.png',
    //         }]
    //       }]
    //     },
    //     caption: 'Peter is Happy!'
    //   }]
    // });

  }
}
