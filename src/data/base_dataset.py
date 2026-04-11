from abc import ABC, abstractmethod

class BaseDataset(ABC):
    def __init__(self, root: str):
        self.root = root
        self.data = None

    @abstractmethod
    def load(self):
        """Loads and processes the dataset."""
        pass

    @property
    @abstractmethod
    def num_nodes(self) -> int:
        pass

    @property
    @abstractmethod
    def num_relations(self) -> int:
        pass
