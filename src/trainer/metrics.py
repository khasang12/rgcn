import torch

def compute_mrr(pos_scores, neg_scores):
    """
    Computes Mean Reciprocal Rank (MRR) and Hits@K.
    pos_scores: (N,) tensor of positive triple scores
    neg_scores: (N, num_negative) tensor of negative triple scores
    """
    # Merge pos and neg scores: (N, 1 + num_negative)
    scores = torch.cat([pos_scores.unsqueeze(1), neg_scores], dim=1)
    
    # Sort in descending order
    _, sorted_indices = torch.sort(scores, dim=1, descending=True)
    
    # Find the rank of the positive score (which is always at index 0 initially)
    ranks = (sorted_indices == 0).nonzero(as_tuple=True)[1] + 1.0
    
    mrr = torch.mean(1.0 / ranks).item()
    hits1 = torch.mean((ranks <= 1).float()).item()
    hits3 = torch.mean((ranks <= 3).float()).item()
    hits10 = torch.mean((ranks <= 10).float()).item()
    
    return mrr, hits1, hits3, hits10

def compute_accuracy(preds, labels):
    """
    Computes accuracy for node classification.
    preds: (N, num_classes) log probabilities
    labels: (N,) ground truth classes
    """
    _, pred_classes = preds.max(dim=1)
    correct = (pred_classes == labels).sum().item()
    return correct / labels.size(0)
