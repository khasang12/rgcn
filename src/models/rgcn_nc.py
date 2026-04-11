import torch
from torch import nn
from torch_geometric.nn import RGCNConv
import torch.nn.functional as F

class RGCNNodeClassification(nn.Module):
    def __init__(self, num_nodes, num_relations, num_classes, hidden_dim=16, num_layers=2, dropout=0.2, num_bases=None, num_blocks=None):
        super().__init__()
        self.node_emb = nn.Parameter(torch.Tensor(num_nodes, hidden_dim))
        nn.init.xavier_uniform_(self.node_emb)
        self.dropout = dropout

        self.convs = nn.ModuleList()
        in_dim = hidden_dim
        for i in range(num_layers - 1):
            self.convs.append(
                RGCNConv(in_dim, hidden_dim, num_relations, num_bases=num_bases, num_blocks=num_blocks)
            )
        
        # Final layer maps to number of classes
        self.convs.append(
            RGCNConv(hidden_dim, num_classes, num_relations, num_bases=num_bases, num_blocks=num_blocks)
        )

    def forward(self, edge_index, edge_type):
        x = self.node_emb
        for i, conv in enumerate(self.convs):
            x = conv(x, edge_index, edge_type)
            if i < len(self.convs) - 1:
                x = F.relu(x)
                x = F.dropout(x, p=self.dropout, training=self.training)
        return F.log_softmax(x, dim=-1)
