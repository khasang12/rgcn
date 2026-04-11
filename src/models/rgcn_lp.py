import torch
from torch import nn
from torch_geometric.nn import RGCNConv
import torch.nn.functional as F
from .layers.decoders import DistMult

class RGCNLinkPrediction(nn.Module):
    def __init__(self, num_nodes, num_relations, hidden_dim, num_layers=2, dropout=0.2, num_bases=None, num_blocks=None):
        super().__init__()
        self.node_emb = nn.Parameter(torch.Tensor(num_nodes, hidden_dim))
        nn.init.xavier_uniform_(self.node_emb)
        self.dropout = dropout

        self.convs = nn.ModuleList()
        for i in range(num_layers):
            self.convs.append(
                RGCNConv(
                    in_channels=hidden_dim, 
                    out_channels=hidden_dim, 
                    num_relations=num_relations, 
                    num_bases=num_bases, 
                    num_blocks=num_blocks
                )
            )
            
        self.decoder = DistMult(num_relations=num_relations, hidden_dim=hidden_dim)

    def forward_encoder(self, edge_index, edge_type):
        x = self.node_emb
        for i, conv in enumerate(self.convs):
            x = conv(x, edge_index, edge_type)
            if i < len(self.convs) - 1:
                x = F.relu(x)
                x = F.dropout(x, p=self.dropout, training=self.training)
        return x

    def forward(self, edge_index, edge_type, head_idx, rel_type, tail_idx):
        # Calculate full graph embeddings
        x = self.forward_encoder(edge_index, edge_type)
        
        # Decode specific triplets
        head_emb = x[head_idx]
        tail_emb = x[tail_idx]
        
        scores = self.decoder(head_emb, rel_type, tail_emb)
        return scores
