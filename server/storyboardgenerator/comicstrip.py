import attr
from collections import UserList, Counter


class CostExceeded(Exception):
    """Attempted to exceed the capacity of this entity with the cost of itself and its children."""


class Entity(UserList):
    """Each entity takes up space inside a panel."""
    _cost = 0
    _capacity = {}
    name = ""
    props = []

    def __init__(self, cost=None, capacity=None, **kwargs):
        super().__init__(**kwargs)
        if cost is not None:
            self._cost = cost

    @property
    def cost(self):
        myself = Counter({type(self): self._cost})

        for c in self:
            if hasattr(c, "cost"):
                myself += c.cost

        return myself

    def children(self, cls):
        return [c for c in self if isinstance(c, cls)]

    def __repr__(self):
        return "{cls}(mycost={x._cost!r}, cost={x.cost!r}, c={a}, children={c})".format(cls=self.__class__.__name__, x=self, a=self.cost, c=len(self))

    def append(self, item):
        """
        If the cost would be exceeded, raise CostExceeded exception instead of appending.
        TODO: This function is not aware of Parents. If a child is added successfully, it could be modified to exceed later.
        """

        # costless objects are free!
        if hasattr(item, "cost") and hasattr(self, "_capacity"):
            proposed = item.cost + self.cost

            for concept in self._capacity:
                if concept in proposed:
                    if self._capacity[concept] < proposed[concept]:
                        raise CostExceeded(concept)

            print("Compare:", proposed, self._capacity)
        super().append(item)


class RenderedActor(Entity):
    """A person or other speaking object. Owns its own Words. Is NOT a global construct. References art."""
    _cost = 1


class Words(Entity):
    _data = ""

    def __init__(self, value="", **kwargs):
        super().__init__(**kwargs)
        self._data = value

    def __repr__(self):
        return self._data

    @property
    def _cost(self):
        return len(self._data)


class ComicStrip(Entity):
    """A comic strip consists of a Sequence of Panels, and a collection of previously-used assets."""


class Panel(Entity):
    """
    A Panel contains references to Actors & Text, and can be serialized to an Asset list.
    A Panel doesn't know its own position.
    TODO: Should spoken/thought text be a child of the Panel?
    """

    _capacity = {
        # Class, maximum cost
        RenderedActor: 2,
        Words: 85
    }
