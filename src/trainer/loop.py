import torch
import torch.nn.functional as F
import wandb
from tqdm import tqdm
from .metrics import compute_mrr, compute_accuracy

class Trainer:
    def __init__(self, model, optimizer, config, device):
        self.model = model.to(device)
        self.optimizer = optimizer
        self.config = config
        self.device = device
        self.task = config.model.task

    def train_link_prediction(self, dataset):
        train_data = dataset.train_data.to(self.device)
        self.model.train()
        
        edge_index = train_data.edge_index
        edge_type = train_data.edge_type
        
        epochs = self.config.epochs
        with tqdm(range(epochs), desc="Training LP") as pbar:
            for epoch in pbar:
                self.optimizer.zero_grad()
                
                # Predict all positive edges
                pos_scores = self.model(edge_index, edge_type, edge_index[0], edge_type, edge_index[1])
                
                # Create random negatives (corrupt tail)
                neg_tail = torch.randint(0, dataset.num_nodes, (edge_index.size(1),), device=self.device)
                neg_scores = self.model(edge_index, edge_type, edge_index[0], edge_type, neg_tail)
                
                # Margin ranking loss with L2 regularization
                loss = F.margin_ranking_loss(
                    pos_scores, neg_scores, 
                    target=torch.ones_like(pos_scores), 
                    margin=1.0
                )
                
                if hasattr(self.config.model, 'regularization_weight'):
                    # L2 reg exactly as per paper's DistMult implementation
                    reg_loss = self.config.model.regularization_weight * torch.sum(self.model.node_emb ** 2)
                    loss = loss + reg_loss
                
                loss.backward()
                self.optimizer.step()
                
                if self.config.use_wandb:
                    wandb.log({"train/loss": loss.item()})
                pbar.set_postfix(loss=loss.item())

    def train_node_classification(self, dataset):
        data = dataset.train_data.to(self.device)
        self.model.train()
        
        epochs = self.config.epochs
        with tqdm(range(epochs), desc="Training NC") as pbar:
            for epoch in pbar:
                self.optimizer.zero_grad()
                out = self.model(data.edge_index, data.edge_type)
                
                loss = F.nll_loss(out[data.train_mask], data.y[data.train_mask])
                loss.backward()
                self.optimizer.step()
                
                acc = compute_accuracy(out[data.train_mask], data.y[data.train_mask])
                if self.config.use_wandb:
                    wandb.log({"train/loss": loss.item(), "train/acc": acc})
                pbar.set_postfix(loss=loss.item(), acc=acc)

    def fit(self, dataset):
        if self.task == "link_prediction":
            self.train_link_prediction(dataset)
        elif self.task == "node_classification":
            self.train_node_classification(dataset)
        else:
            raise ValueError(f"Unknown task {self.task}")
