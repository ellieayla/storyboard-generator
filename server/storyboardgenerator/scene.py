

import attr
import itertools



@attr.s
class LineOfEntity(object):
    name = attr.ib()
    parenthetical = attr.ib(default="")


@attr.s
class LineOfAction(LineOfEntity):
    """An actor can talk, and has a location"""
    target = attr.ib(default=None)
    speech = attr.ib(default="")
    def __init__(self, target, **kwargs):
        if target == "":
            target = None
        super().__init__(target=target, **kwargs)


@attr.s
class LineOfLocation(LineOfEntity):
    """A location, has a name"""
    properties = attr.ib(default=[])

@attr.s
class ConceptualEntity(object):
    name = attr.ib()
    properties = attr.ib(default=[])


@attr.s
class Actor(ConceptualEntity):
    """An actor can talk, and has a starting location"""
    starting_location = attr.ib(default=None)

    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.current_location = self.starting_location


def lines_to_Scene(lines):
    """
    Iterate over all input lines, and construct:
     * a list of all Actors and Locations in comic strip, with their Initial States
     * a list of all ChangeEvents that occur in the comic strip, citing their Actors and Locations
    """
    actors = {}
    locations = {}
    actions = []

    first_seen_location = None

    for e in lines:
        if type(e) == LineOfLocation:
            if e.name not in locations:
                locations[e.name] = e
            if first_seen_location is None:
                first_seen_location = locations[e.name]

    most_recently_seen_location = first_seen_location

    for e in lines:
        if type(e) == LineOfLocation:
            most_recently_seen_location = e
        elif type(e) == LineOfAction:
            actorname = e.name
            if actorname not in actors:
                actors[actorname] = Actor(name=actorname, starting_location=most_recently_seen_location)

    # Render speech objects with real object references
    for e in lines:
        if type(e) == LineOfAction:
            actorname = e.name
            parentheticals = [s.strip().lower() for s in e.parenthetical[1:-1].split(",")] if e.parenthetical else []
            actions.append(LineOfAction(
                name = actors[actorname],
                target = actors.get(e.target),
                parenthetical = parentheticals,
                speech = e.speech.strip()
            ))

    return actions


MAX_TEXT_LENGTH_IN_PANEL = len("Must be a virtual infrastructure issue. Let me route this to the virtualization team.")
def text_fits_in_one_panel(textlist):
    accumulator = 0
    for t in textlist:
        accumulator += len(t)

    return accumulator <= MAX_TEXT_LENGTH_IN_PANEL
