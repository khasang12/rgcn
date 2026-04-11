import argparse
import torch
from omegaconf import OmegaConf

from src.models.rgcn_lp import RGCNLinkPrediction
from src.inference.predictor import RGCNPredictor
from src.data.fb15k237 import FB15k237Dataset

def main():
    parser = argparse.ArgumentParser(description="Run R-GCN Link Prediction inference")
    parser.add_argument("--model_weights", type=str, default="checkpoints/rgcn_link_prediction.pt", help="Path to state dict weights")
    parser.add_argument("--head", type=int, required=True, help="Head entity index")
    parser.add_argument("--rel", type=int, required=True, help="Relation type index")
    parser.add_argument("--tail", type=int, required=True, help="Tail entity index")
    args = parser.parse_args()

    # Load config without booting hydra decorator to demonstrate standalone inference
    lp_cfg = OmegaConf.load("conf/model/link_prediction.yaml")
    
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    
    # Ideally, context graph structure should be persisted to disk.
    # We load from FB15k-237 raw dataset just to instantiate context.
    dataset = FB15k237Dataset()
    num_nodes = dataset.num_nodes
    num_relations = dataset.num_relations

    config = {
        "num_nodes": num_nodes,
        "num_relations": num_relations,
        "hidden_dim": lp_cfg.hidden_dim,
        "num_layers": lp_cfg.num_layers,
        "dropout": lp_cfg.dropout,
        "num_bases": lp_cfg.num_bases if lp_cfg.decomposition == 'basis' else None,
        "num_blocks": lp_cfg.num_blocks if lp_cfg.decomposition == 'block' else None
    }

    predictor = RGCNPredictor(
        model_class=RGCNLinkPrediction,
        model_config=config,
        weights_path=args.model_weights,
        device=device
    )

    print(f"Executing Query Triple: ({args.head}, {args.rel}, {args.tail})")
    
    score = predictor.predict_link(
        edge_index=dataset.train_data.edge_index,
        edge_type=dataset.train_data.edge_type,
        head_idx=args.head,
        rel_type=args.rel,
        tail_idx=args.tail
    )
    
    print(f"Inference Score: {score:.4f}")

if __name__ == "__main__":
    main()
