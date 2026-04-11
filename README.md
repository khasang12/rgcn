# R-GCN Explorer: Interactive Visualization of Relational Graph Convolutional Networks

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-blue)](https://khasang12.github.io/rgcn)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

An interactive educational web application that visualizes and explains Relational Graph Convolutional Networks (R-GCNs) for knowledge graph completion and entity classification. Based on the seminal paper ["Modeling Relational Data with Graph Convolutional Networks"](https://arxiv.org/abs/1703.06103) by Schlichtkrull et al. (2017).

## 🚀 Live Demo

The interactive visualization is deployed via GitHub Pages:
**[https://khasang12.github.io/rgcn](https://khasang12.github.io/rgcn)**

## 📖 Overview

This project provides an interactive exploration of R-GCNs with the following features:

- **Interactive Message Passing**: Visualize how different relation types transform neighbor messages
- **Parameter Regularization**: Explore basis and block-diagonal decompositions to combat parameter explosion
- **Implementation Code**: Review PyTorch Geometric implementation of R-GCN layers
- **Benchmark Results**: Compare R-GCN performance against traditional factorization models
- **Mathematical Details**: Proper LaTeX rendering of all equations using KaTeX

## 🏗️ Project Structure

```text
rgcn/
├── docs/                    # Web visualizer frontend (GitHub Pages)
│   ├── index.html          # Main HTML interface
│   ├── style.css           # Custom UI styles
│   └── script.js           # Interactive graph & TeX visualizations
├── src/                     # PyTorch backend codebase
│   ├── data/               # FB15k-237 data ingestors
│   ├── models/             # PyG Architectures (LP, NC, DistMult)
│   ├── trainer/            # Optimizers, Training & Metric computation
│   └── inference/          # Headless inference prediction schemas
├── conf/                    # Hydra configuration files
│   ├── config.yaml         # Training hyperparams & W&B toggles
│   └── model/              # Task specific (link_prediction vs node_classification)
├── pyproject.toml           # Poetry dependency and package management
├── train.py                 # Training pipeline entrypoint
├── infer.py                 # CLI interface for loading weights & predicting
└── R-GCN.pdf                # Original 2017 research paper
```

## 🎯 Key Concepts Illustrated

### 1. **Relational Message Passing**
Traditional GCNs use a single weight matrix for all edges. R-GCNs use relation-specific transformations:

$$
h_i^{(l+1)} = \sigma\left( \sum_{r \in \mathcal{R}} \sum_{j \in \mathcal{N}_i^r} \frac{1}{c_{i,r}} W_r^{(l)} h_j^{(l)} + W_0^{(l)} h_i^{(l)} \right)
$$

### 2. **Parameter Regularization Techniques**
- **Basis Decomposition**: $W_r = \sum_{b=1}^B a_{rb} V_b$
- **Block-Diagonal Decomposition**: $W_r = \bigoplus_{b=1}^B Q_{br}$

### 3. **Encoder-Decoder Framework**
R-GCNs serve as encoders to produce entity embeddings, which are then decoded using factorization models (DistMult, ComplEx) for link prediction.

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Visualizations**: [Chart.js](https://www.chartjs.org/)
- **Math Rendering**: [KaTeX](https://katex.org/)
- **Deployment**: GitHub Pages

## 📊 Performance Results

The visualization includes benchmark results from the FB15k-237 dataset:

| Model | MRR | Hits@10 | Parameters |
|-------|-----|---------|------------|
| DistMult | 0.241 | 0.419 | ~1.5M |
| ComplEx | 0.247 | 0.428 | ~3.0M |
| R-GCN + DistMult | **0.248** | **0.433** | ~2.8M |
| R-GCN + ComplEx | **0.253** | **0.441** | ~4.3M |

## 🚀 Visual Interface Local Run

To run the interactive explorer locally:

1. Clone the repository:
   ```bash
   git clone https://github.com/khasang12/rgcn.git
   cd rgcn
   ```

2. Open `docs/index.html` in your browser:
   ```bash
   # On macOS
   open docs/index.html
   ```

## 🐍 PyTorch Geometric Backend Setup

Alongside the frontend educational visualizer, this repository provides a full PyTorch backend architecture to dynamically train Node Classification and Link Prediction graphs exactly mirroring the paper mechanics, integrated with `hydra` and `wandb`.

### 1. Installation Environment

```bash
poetry install
poetry env activate
```

### 2. **Training Pipelines**
Configurations map automatically to YAML schemas. Output models compile cleanly into the dynamically generated `./checkpoints` directory.
```bash
# Link prediction loop (Dataset defaults to FB15k-237)
poetry run python3 train.py model=link_prediction epochs=50

# Target a Block-diagonal parameter regularization schema
poetry run python3 train.py model.decomposition=block model.num_blocks=100
```

### 3. Edge Inference
A standalone inference system (`infer.py`) isolates evaluation requests from heavy PyTorch training data-loops allowing programmatic Triple scoring:
```bash
poetry run python3 infer.py --head 0 --rel 1 --tail 10 --model_weights checkpoints/rgcn_link_prediction.pt
```

## 🌐 Web Deployment

The frontend visualizer site is configured for GitHub Pages deployment:

1. Repository settings → Pages → Source: `docs` folder
2. The `.nojekyll` file ensures all files are served correctly
3. The site will be available at `https://khasang12.github.io/rgcn`

## 📚 Academic References

1. Schlichtkrull, M., Kipf, T. N., Bloem, P., van den Berg, R., Titov, I., & Welling, M. (2017). *Modeling Relational Data with Graph Convolutional Networks*. European Semantic Web Conference.
2. Kipf, T. N., & Welling, M. (2016). *Semi-Supervised Classification with Graph Convolutional Networks*. ICLR.
3. Yang, B., Yih, W., He, X., Gao, J., & Deng, L. (2014). *Embedding Entities and Relations for Learning and Inference in Knowledge Bases*. ICLR.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- The authors of the original R-GCN paper for their groundbreaking work
- The open-source communities behind Tailwind CSS, Chart.js, and KaTeX
- All contributors and users of this educational resource

---

*Created for educational purposes. All benchmark results are from the original research paper.*