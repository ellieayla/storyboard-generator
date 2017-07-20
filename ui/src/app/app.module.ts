import { BrowserModule } from '@angular/platform-browser';
import { HttpModule } from '@angular/http';
import { NgModule } from '@angular/core';
import { ClarityModule } from 'clarity-angular';
import { AppComponent } from './app.component';
import { WriterComponent } from './writer/writer';
import { InstructionsComponent } from './instructions/instructions';
import { StoryboardComponent } from './storyboard/storyboard';
import { PanelComponent } from './panel/panel';
import { StoryboardApi } from './api/storyboard.api';

@NgModule({
  declarations: [
    AppComponent,
    WriterComponent,
    InstructionsComponent,
    StoryboardComponent,
    PanelComponent
  ],
  imports: [
    BrowserModule,
    HttpModule,
    ClarityModule.forRoot()
  ],
  providers: [
    StoryboardApi
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
