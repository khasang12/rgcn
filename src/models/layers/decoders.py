import torch
from torch import nn

class DistMult(nn.Module):
    def __init__(self, num_relations, hidden_dim):
        super().__init__()
        self.rel_emb = nn.Parameter(torch.Tensor(num_relations, hidden_dim))
        nn.init.xavier_uniform_(self.rel_emb)

    def forward(self, head_emb, rel_type, tail_emb):
        """
        DistMult scoring function: f(h, r, t) = <h, w_r, t>
        """
        rel = self.rel_emb[rel_type]
        score = torch.sum(head_emb * rel * tail_emb, dim=-1)
        return score
