import torch
from torch_geometric.datasets import FB15k_237
from .base_dataset import BaseDataset

class FB15k237Dataset(BaseDataset):
    def __init__(self, root: str = "data/FB15k-237"):
        super().__init__(root)
        self.load()

    def load(self):
        self.train_data = FB15k_237(self.root, split='train')[0]
        self.val_data = FB15k_237(self.root, split='val')[0]
        self.test_data = FB15k_237(self.root, split='test')[0]

    @property
    def num_nodes(self) -> int:
        return self.train_data.num_nodes

    @property
    def num_relations(self) -> int:
        # PyG FB15k-237 num_relations can be inferred from max edge_type + 1
        return int(torch.max(self.train_data.edge_type)) + 1
