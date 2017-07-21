import { Component, Output, EventEmitter } from '@angular/core';
import { CharacteristicsApi } from '../api/characteristics.api';

@Component({
  selector: 'app-documentation',
  templateUrl: './documentation.html',
  styleUrls: ['./documentation.scss']
})
export class DocumentationComponent {

  public characteristics: any;

  constructor(
    private characteristicsApi: CharacteristicsApi
  ) {
    this.characteristicsApi.getCharacteristics().then(response => {
      this.characteristics = response;
      console.log('charactersi:', this.characteristics);
    });
  }
}
