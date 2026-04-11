import hydra
from omegaconf import DictConfig, OmegaConf
import torch
import wandb

from src.data.fb15k237 import FB15k237Dataset
from src.models.rgcn_lp import RGCNLinkPrediction
from src.models.rgcn_nc import RGCNNodeClassification
from src.trainer.loop import Trainer

@hydra.main(version_base="1.3", config_path="conf", config_name="config")
def main(cfg: DictConfig):
    print(OmegaConf.to_yaml(cfg))
    device = torch.device(cfg.device if torch.cuda.is_available() else "cpu")
    
    # 1. Dataset setup
    if cfg.dataset == "fb15k237":
        dataset = FB15k237Dataset()
    else:
        raise ValueError(f"Dataset {cfg.dataset} not implemented")
        
    num_nodes = dataset.num_nodes
    num_relations = dataset.num_relations

    # 2. Model setup
    if cfg.model.task == "link_prediction":
        model = RGCNLinkPrediction(
            num_nodes=num_nodes,
            num_relations=num_relations,
            hidden_dim=cfg.model.hidden_dim,
            num_layers=cfg.model.num_layers,
            dropout=cfg.model.dropout,
            num_bases=cfg.model.num_bases if cfg.model.decomposition == 'basis' else None,
            num_blocks=cfg.model.num_blocks if cfg.model.decomposition == 'block' else None
        )
    elif cfg.model.task == "node_classification":
        # Hardcoding num_classes temporarily for scaffolding
        num_classes = 4 
        model = RGCNNodeClassification(
            num_nodes=num_nodes,
            num_relations=num_relations,
            num_classes=num_classes,
            hidden_dim=cfg.model.hidden_dim,
            num_layers=cfg.model.num_layers,
            dropout=cfg.model.dropout,
            num_bases=cfg.model.num_bases if cfg.model.decomposition == 'basis' else None,
            num_blocks=cfg.model.num_blocks if cfg.model.decomposition == 'block' else None
        )
    else:
        raise ValueError(f"Unknown task {cfg.model.task}")

    # 3. W&B Tracking setup
    if cfg.use_wandb:
        wandb.init(project=cfg.wandb_project, config=OmegaConf.to_container(cfg))
        wandb.watch(model, log="all")

    # 4. Training
    optimizer = torch.optim.Adam(model.parameters(), lr=cfg.lr, weight_decay=cfg.weight_decay)
    trainer = Trainer(model, optimizer, cfg, device)
    
    trainer.fit(dataset)
    
    # 5. Save Model
    import os
    os.makedirs("checkpoints", exist_ok=True)
    save_path = f"checkpoints/rgcn_{cfg.model.task}.pt"
    torch.save(model.state_dict(), save_path)
    print(f"Model saved to {save_path}")
    
    if cfg.use_wandb:
        wandb.finish()

if __name__ == "__main__":
    main()
