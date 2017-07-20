import { Component, Input, OnChanges, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { StoryboardApi, Panel, Actor, Position } from '../api/storyboard.api';

interface Offset {
  x: number;
  y: number;
}

interface Dimensions {
  width: number;
  height: number;
}

interface RenderDetails {
  image: HTMLImageElement;
  offset: Offset;
  dimensions: Dimensions;
}

const BACKGROUND_OFFSET: Offset = { x: 0, y: 0 };
const BACKGROUND_DIMESIONS: Dimensions = { width: 600, height: 400 };

const ACTOR_OFFSET: Offset = { x: 0, y: 0 };
const ACTOR_DIMESIONS: Dimensions = { width: 300, height: 448 };

const offsets: Map<Position, Offset> = new Map<Position, Offset>();
offsets.set(Position.LEFT, { x: 0, y: 0 });
offsets.set(Position.CENTER, { x: 200, y: 0 });
offsets.set(Position.RIGHT, { x: 400, y: 0 });

/**
 * Root level component for the Alerts page.
 */
@Component({
  selector: 'app-panel',
  templateUrl: './panel.html',
  styleUrls: ['./panel.scss']
})
export class PanelComponent implements OnChanges, AfterViewInit {

  @Input() public panel: Panel;

  @ViewChild('canvas') canvas: ElementRef;
  context: CanvasRenderingContext2D;

  public ngOnChanges(changes) {
    if (changes.panel) {
      this.render();
    }
  }

  /** Recalculate any necessary panel properies */
  private render() {
    if (!this.panel || !this.context) {
      return;
    }

    // Do the initial render of each individual layers
    const layerPromises = [];
    layerPromises.push(this.loadLayer(this.panel.background.url, BACKGROUND_OFFSET, BACKGROUND_DIMESIONS));
    layerPromises.push(... this.panel.actors.map(a => this.loadLayer(a.url, offsets.get(a.position), ACTOR_DIMESIONS)));

    // Render all the layers to the canvas
    Promise.all(layerPromises)
      .then(layers => {
        layers.forEach((layer: RenderDetails) => {
          console.log('render:', layer);
          this.context.drawImage(layer.image, layer.offset.x, layer.offset.y, layer.dimensions.width, layer.dimensions.height);
        });
      });
  }

  public ngAfterViewInit() {
    console.log('after');
    this.context = (<HTMLCanvasElement>this.canvas.nativeElement).getContext('2d');
    console.log('context', this.context);
    this.render();
  }

  /**
   * Loads the individual layer
   * @param url
   * @param offset
   * @param dimensions
   */
  private loadLayer(url: string, offset?: Offset, dimensions?: Dimensions): Promise<RenderDetails> {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => {
        console.log('loaded:', url);
        resolve({
          image,
          offset: offset || { x: 0, y: 0 },
          dimensions: dimensions || { width: 100, height: 100 }
        });
      };
      image.src = url;
    });
  }
}
