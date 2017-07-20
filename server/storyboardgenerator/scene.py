import attr
import itertools


@attr.s
class Entity(object):
    name = attr.ib()


@attr.s
class Actor(Entity):
    """An actor can talk, and has a starting location"""
    body = attr.ib()
    starting_location = attr.ib()
    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        self.current_location = self.starting_location


@attr.s
class LineOfAction(Entity):
    """An actor can talk, and has a location"""
    target = attr.ib(default=None)
    speech = attr.ib(default="")
    parenthetical = attr.ib(default=[])
    def __init__(self, target, **kwargs):
        if target == "":
            target = None
        super().__init__(target=target, **kwargs)


@attr.s
class LineOfLocation(Entity):
    """A location, has a name"""
    parenthetical = attr.ib(default=[])

class Scene(object):
    """
    Conceptual model for a scene, including a short-list of the Locations and Actors participating.
    """
    @property
    def actor_names(self):
        return set(self.actors.keys())

    @property
    def location_names(self):
        return set(self.locations.keys())

    def __init__(self, entities):
        self.actors = {}
        self.locations = {}
        self.actions = []

        first_seen_location = None

        for e in entities:
            if type(e) == LineOfLocation:
                if e.name not in self.locations:
                    self.locations[e.name] = e
                if first_seen_location is None:
                    first_seen_location = self.locations[e.name]

        most_recently_seen_location = first_seen_location

        for e in entities:
            if type(e) == LineOfLocation:
                most_recently_seen_location = e
            elif type(e) == LineOfAction:
                actorname = e.name
                if actorname not in self.actors:
                    self.actors[actorname] = Actor(name=actorname, starting_location=most_recently_seen_location, body=None)

        # Render speech objects with real object references
        for e in entities:
            if type(e) == LineOfAction:
                actorname = e.name
                parentheticals = [s.strip().lower() for s in e.parenthetical[1:-1].split(",")] if e.parenthetical else []
                self.actions.append(LineOfAction(
                    name = self.actors[actorname],
                    target = self.actors.get(e.target),
                    parenthetical = parentheticals,
                    speech = e.speech.strip()
                ))

    def __repr__(self):
        return "{cls}(actors={x.actor_names!r}, locations={x.location_names!r})".format(cls=self.__class__.__name__, x=self)

    def as_panels(self):
        for action in self.actions:

            # yield action
            if action.speech:
                yield text_fits_in_one_panel(action.speech)


MAX_TEXT_LENGTH_IN_PANEL = len("Must be a virtual infrastructure issue. Let me route this to the virtualization team.")
def text_fits_in_one_panel(textlist):
    accumulator = 0
    for t in textlist:
        accumulator += len(t)

    return accumulator <= MAX_TEXT_LENGTH_IN_PANEL
