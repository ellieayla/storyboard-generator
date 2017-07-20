import { Component, Input, OnChanges, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { StoryboardApi, Panel, Position, Layer } from '../api/storyboard.api';

interface Offset {
  x: number;
  y: number;
}

interface Dimensions {
  width: number;
  height: number;
}

interface RenderDetails {
  image?: HTMLImageElement;
  text?: string;
  offset: Offset;
  dimensions: Dimensions;
}

// Offset / Dimension Constants
const DEFAULT_OFFSET: Offset = { x: 0, y: 0 };
const BACKGROUND_OFFSET: Offset = { x: 0, y: 0 };
const BACKGROUND_DIMESIONS: Dimensions = { width: 600, height: 400 };

const DEFAULT_TEXT_DIMENSIONS: Dimensions = { width: 300, height: 400 };

// Mapping of positions to offsets
const offsets: Map<Position, Offset> = new Map<Position, Offset>();
offsets.set(Position.LEFT, { x: 0, y: 0 });
offsets.set(Position.CENTER, { x: 150, y: 0 });
offsets.set(Position.RIGHT, { x: 310, y: 0 });

/** flatMap implementation */
const flatMap = function(array, callback) {
  return [].concat.apply([], array.map(callback));
};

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

  public ngAfterViewInit() {
    this.context = (<HTMLCanvasElement>this.canvas.nativeElement).getContext('2d');
    this.render();
  }

  private renderSpeech(text: string, offset: Offset = DEFAULT_OFFSET, dimensions?: Dimensions) {
    // TODO: render the text
    console.log('renderSpeach:', text, offset, dimensions);
  }

  /**
   * Render the current panel into the canvas
   */
  private render(parentOffset: Offset = DEFAULT_OFFSET) {
    if (!this.panel || !this.context) {
      return;
    }

    // console.log('render:', this.panel);

    // Prepare the layers for rendering, starting with the root layer
    const layerPromises: Promise<RenderDetails>[] = this.prepareLayer(this.panel.layer);

    // Render all the layers to the canvas
    Promise.all(layerPromises)
      .then(layers => {
        layers.forEach((layer: RenderDetails) => {
          // console.log('layer:', layer);
          if (layer.image) {
            this.context.drawImage(layer.image, layer.offset.x, layer.offset.y, layer.dimensions.width, layer.dimensions.height);
          }

          if (layer.text) {
            this.renderSpeech(layer.text, layer.offset, layer.dimensions);
          }
        });
      });

    // TODO: this should be done inside the rendering above
    // this.renderSpeech('hello world!');
  }

  /**
   * Recursvily load the given layer. Returns a list of promises that will resolve once the images are loaded.
   */
  private prepareLayer(layer: Layer, parentOffset: Offset = DEFAULT_OFFSET): Promise<RenderDetails>[] {
    // Do the initial render of each individual layers
    const layerPromises = [];

    // Compute the offsets for the current layer based on the parents offsets and the current layers offets
    const currentLayerOffset = layer.position ? offsets.get(layer.position) : DEFAULT_OFFSET;
    const computedOffset = {
      x: parentOffset.x + currentLayerOffset.x,
      y: parentOffset.y + currentLayerOffset.y
    };

    // Load the current layer
    if (layer.url) {
      layerPromises.push(this.loadLayer(layer.url, computedOffset));
    }

    if (layer.text) {
      layerPromises.push(Promise.resolve({
        text: layer.text,
        offset: computedOffset,
        dimensions: DEFAULT_TEXT_DIMENSIONS
      }));
    }

    // If the layer has children, recursively load those layers with the currentLayer's offset as the parent
    if (layer.children) {
      layerPromises.push(
        ... flatMap(layer.children, childLayer => {
          const layerResults = this.prepareLayer(childLayer, computedOffset);
          return layerResults;
        })
      );
    }

    return layerPromises;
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

        // compute dimensions from loaded image
        dimensions = dimensions || { width: image.width, height: image.height };

        // TODO: HACK FOR BACKGROUND IMAGES
        if (dimensions.width === 1200) {
          dimensions = BACKGROUND_DIMESIONS;
        }

        // Image loaded and ready to be rendered, resolve the promise
        resolve({
          image,
          offset: offset || { x: 0, y: 0 },
          dimensions
        });
      };

      // Initiate the load
      image.src = url;
    });
  }
}
