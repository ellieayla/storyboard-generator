import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-writer',
  templateUrl: './writer.html',
  styleUrls: ['./writer.scss']
})
export class WriterComponent {

  @Output() storyChange = new EventEmitter<string>();

  private _story: string = `ROOM A (computer)
Mark: (confused)
Narrator: Mark is very confused

ROOM B (computer)
Sarah: (happy)
Narrator: Sarah is happy!

ROOM C (computer)
Ethan: (reverse)
Narrator: Ethan is actually doing work...

ROOM D
Jamie: (blue shirt)
Sign: App Owner: Jaime
Narrator: Ethan looks up the villain VM's owner, Jaime.

ROOM E
Ethan: (purple shirt,anxious)
Ethan -> Jaime: Here's the situation...
Narrator: Ethan calls Jamie and explains the situation.
Jaime -> Ethan: It's okay to power off the VM.
Narrator: Jaime tells Ethan the issue is being fixed and it's ok to restart the VM as a temporary workaround.
Ethan: (happy) This is going to be easy.

SCENE
Character: (property)
Character: thought text
Character -> Character: (property,emotion) speech text

ROOM 1
Jaime: (blue shirt)

ROOM 2
Ethan: (purple shirt)
Jaime -> Ethan: (phone) It's ok to power off the VM.
Ethan: That was easy (thought bubble)
Ethan -> Ethan: What was I thinking? (speech bubble)
Narrator: Jaime tells Ethan the issue (renders outside)
Narrator -> Jaime: Jaime is the application owner (renders inside)`;

  public get story(): string {
    return this._story;
  }

  public set story(story: string) {
    this._story = story;
    this.storyChange.emit(this._story);
  }

}
