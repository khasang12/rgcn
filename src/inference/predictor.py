import torch

class RGCNPredictor:
    def __init__(self, model_class, model_config, weights_path, device="cpu"):
        self.device = torch.device(device)
        self.model = model_class(**model_config)
        self.model.load_state_dict(torch.load(weights_path, map_location=self.device))
        self.model.to(self.device)
        self.model.eval()
        
    @torch.no_grad()
    def predict_link(self, edge_index, edge_type, head_idx, rel_type, tail_idx):
        """
        Runs contextual link prediction query.
        """
        head_idx = torch.tensor([head_idx], device=self.device)
        rel_type = torch.tensor([rel_type], device=self.device)
        tail_idx = torch.tensor([tail_idx], device=self.device)
        
        edge_index = edge_index.to(self.device)
        edge_type = edge_type.to(self.device)
        
        score = self.model(edge_index, edge_type, head_idx, rel_type, tail_idx)
        return score.item()
