
from storyboardgenerator.parser import parse, ParseError, to_objects
from storyboardgenerator.scene import Scene


STORY = """

ROOM 1 (computer)
Jamie: (blue shirt)
Sign: App Owner: Jaime
Narrator: Ethan looks up the villain VM's owner, Jaime.

ROOM 2: (stuff)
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

Ethan: That was easy  (thought bubble)
Ethan -> Ethan:  What was I thinking?   (speech bubble)

Narrator: Jaime tells Ethan the issue  (renders outside)
Narrator -> Jaime: Jaime is the application owner  (renders inside)
"""


def test_story_txt():
    try:
        story = list(parse(STORY))

    except ParseError as pe:
        print(str(pe))
        raise

    assert len(story) == 24


def test_story_txt_to_Scene():
    story = list(parse(STORY))

    scene = Scene(story)
    assert 'Jamie' in str(scene)


def test_Scene_as_panels():
    story = list(parse(STORY))

    scene = Scene(story)

    for panel in scene.as_panels():
        print(panel)
