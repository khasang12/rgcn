// R-GCN Explorer - Interactive Visualizations
const nodes = [
    { id: 'b', label: 'B', x: 20, y: 20, rel: 'r1', color: 'bg-indigo-600' },
    { id: 'c', label: 'C', x: 80, y: 20, rel: 'r2', color: 'bg-emerald-600' },
    { id: 'd', label: 'D', x: 20, y: 80, rel: 'r2', color: 'bg-emerald-600' },
    { id: 'e', label: 'E', x: 80, y: 80, rel: 'r3', color: 'bg-amber-600' },
    { id: 'f', label: 'F', x: 50, y: 15, rel: 'r1', color: 'bg-indigo-600' }
];

const relNames = {
    'r1': 'Employed By',
    'r2': 'Born In',
    'r3': 'Friend Of'
};

const relColors = {
    'r1': '#4f46e5',
    'r2': '#059669',
    'r3': '#d97706'
};

// Network visualization functions
function createNetwork() {
    const container = document.getElementById('network-container');

    nodes.forEach(node => {
        const nodeEl = document.createElement('div');
        nodeEl.className = `node-circle ${node.color} text-white text-sm z-10`;
        nodeEl.id = `node-${node.id}`;
        nodeEl.innerText = node.label;
        nodeEl.style.left = `${node.x}%`;
        nodeEl.style.top = `${node.y}%`;
        nodeEl.style.transform = 'translate(-50%, -50%)';
        nodeEl.setAttribute('data-rel', node.rel);
        container.appendChild(nodeEl);

        drawEdge(container, 50, 50, node.x, node.y, node.rel, relNames[node.rel]);
    });

    createHeroGraph();
}

function drawEdge(container, x1, y1, x2, y2, relClass, labelText) {
    const containerWidth = container.offsetWidth;
    const containerHeight = container.offsetHeight;

    const px1 = (x1 / 100) * containerWidth;
    const py1 = (y1 / 100) * containerHeight;
    const px2 = (x2 / 100) * containerWidth;
    const py2 = (y2 / 100) * containerHeight;

    const length = Math.sqrt(Math.pow(px2 - px1, 2) + Math.pow(py2 - py1, 2));
    const angle = Math.atan2(py2 - py1, px2 - px1) * 180 / Math.PI;

    const line = document.createElement('div');
    line.className = 'edge-line';
    line.setAttribute('data-rel', relClass);
    line.style.width = `${length}px`;
    line.style.left = `50%`;
    line.style.top = `50%`;
    line.style.transform = `rotate(${angle}deg)`;
    line.style.backgroundColor = relColors[relClass];
    container.appendChild(line);

    const midX = (px1 + px2) / 2;
    const midY = (py1 + py2) / 2;

    const label = document.createElement('div');
    label.className = 'edge-label';
    label.setAttribute('data-rel', relClass);
    label.innerText = labelText;
    label.style.left = `${(midX / containerWidth) * 100}%`;
    label.style.top = `${(midY / containerHeight) * 100}%`;
    label.style.color = relColors[relClass];
    container.appendChild(label);
}

function filterNetwork(rel) {
    document.querySelectorAll('#theory button').forEach(btn => {
        btn.classList.remove('ring-2', 'ring-offset-1');
        if(btn.id.includes(rel) || (rel==='all' && btn.id==='btn-all')){
            btn.classList.add('ring-2', 'ring-offset-1');
            if(rel === 'all') btn.classList.add('ring-stone-800');
            if(rel === 'r1') btn.classList.add('ring-indigo-500');
            if(rel === 'r2') btn.classList.add('ring-emerald-500');
            if(rel === 'r3') btn.classList.add('ring-amber-500');
        }
    });

    const elements = document.querySelectorAll('#network-container [data-rel]');
    elements.forEach(el => {
        if (rel === 'all' || el.getAttribute('data-rel') === rel) {
            el.style.opacity = '1';
        } else {
            el.style.opacity = '0.1';
        }
    });
}

function createHeroGraph() {
    const container = document.getElementById('kg-concept-container');
    const cw = container.offsetWidth;
    const ch = container.offsetHeight;

    const pts = [
        {x: 20, y: 50, c: '#475569', label: 'E1'},
        {x: 50, y: 20, c: '#475569', label: 'E2'},
        {x: 50, y: 80, c: '#475569', label: 'E3'},
        {x: 80, y: 50, c: '#475569', label: 'E4'}
    ];

    const edges = [
        {from: 0, to: 1, c: '#ef4444'},
        {from: 0, to: 2, c: '#3b82f6'},
        {from: 1, to: 3, c: '#10b981'},
        {from: 2, to: 3, c: '#ef4444'},
        {from: 1, to: 2, c: '#f59e0b'}
    ];

    edges.forEach(e => {
        const p1 = pts[e.from];
        const p2 = pts[e.to];
        const px1 = (p1.x/100)*cw; const py1 = (p1.y/100)*ch;
        const px2 = (p2.x/100)*cw; const py2 = (p2.y/100)*ch;
        const len = Math.sqrt(Math.pow(px2-px1,2) + Math.pow(py2-py1,2));
        const ang = Math.atan2(py2-py1, px2-px1) * 180 / Math.PI;

        const line = document.createElement('div');
        line.style.position = 'absolute';
        line.style.height = '2px';
        line.style.backgroundColor = e.c;
        line.style.width = `${len}px`;
        line.style.left = `${px1}px`;
        line.style.top = `${py1}px`;
        line.style.transformOrigin = '0 50%';
        line.style.transform = `rotate(${ang}deg)`;
        line.style.opacity = '0.6';
        container.appendChild(line);
    });

    pts.forEach(p => {
        const n = document.createElement('div');
        n.style.position = 'absolute';
        n.style.width = '24px'; n.style.height = '24px';
        n.style.backgroundColor = p.c;
        n.style.borderRadius = '50%';
        n.style.left = `${p.x}%`; n.style.top = `${p.y}%`;
        n.style.transform = 'translate(-50%, -50%)';
        n.style.color = 'white';
        n.style.fontSize = '10px';
        n.style.display = 'flex';
        n.style.alignItems = 'center';
        n.style.justifyContent = 'center';
        container.appendChild(n);
    });
}

// Basis decomposition visualization
const V1 = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1]
];
const V2 = [
    [0, 0, 1],
    [0, 1, 0],
    [1, 0, 0]
];

function createMatrixGrid(id, data, isResult=false) {
    const grid = document.getElementById(id);
    grid.innerHTML = '';
    grid.style.gridTemplateColumns = `repeat(${data[0].length}, 1fr)`;

    for(let i=0; i<data.length; i++) {
        for(let j=0; j<data[i].length; j++) {
            const cell = document.createElement('div');
            cell.className = 'matrix-cell text-stone-400';
            const val = data[i][j];

            if(!isResult) {
                cell.innerText = val;
                if(val !== 0) cell.style.backgroundColor = '#f1f5f9';
            } else {
                cell.id = `res-cell-${i}-${j}`;
            }
            grid.appendChild(cell);
        }
    }
}

function updateBasisMath() {
    const a1 = parseFloat(document.getElementById('coef-1').value);
    const a2 = parseFloat(document.getElementById('coef-2').value);

    document.getElementById('coef-1-val').innerText = a1.toFixed(1);
    document.getElementById('coef-2-val').innerText = a2.toFixed(1);

    for(let i=0; i<3; i++) {
        for(let j=0; j<3; j++) {
            const res = (a1 * V1[i][j]) + (a2 * V2[i][j]);
            const cell = document.getElementById(`res-cell-${i}-${j}`);
            cell.innerText = res.toFixed(1);

            if(res === 0) {
                cell.style.backgroundColor = 'white';
                cell.style.color = '#94a3b8';
            } else if (res > 0) {
                const intensity = Math.min(res / 2, 1);
                cell.style.backgroundColor = `rgba(79, 70, 229, ${intensity * 0.5})`;
                cell.style.color = '#312e81';
            } else {
                const intensity = Math.min(Math.abs(res) / 2, 1);
                cell.style.backgroundColor = `rgba(5, 150, 105, ${intensity * 0.5})`;
                cell.style.color = '#064e3b';
            }
        }
    }
}

// Block diagonal decomposition visualization
function initBlockGrid() {
    const grid = document.getElementById('block-grid');
    grid.innerHTML = '';
    for(let i=0; i<64; i++) {
        const cell = document.createElement('div');
        cell.className = 'matrix-cell text-[10px]';
        grid.appendChild(cell);
    }
    setBlocks(2);
}

function setBlocks(numBlocks) {
    document.querySelectorAll('[id^="btn-blk-"]').forEach(btn => {
        btn.className = 'px-4 py-2 rounded bg-white border border-stone-300 text-stone-700 text-sm font-medium hover:bg-stone-100 transition';
    });
    const activeBtn = document.getElementById(`btn-blk-${numBlocks}`);
    activeBtn.className = 'px-4 py-2 rounded bg-red-600 border border-red-700 text-white text-sm font-medium transition ring-2 ring-red-200';

    const cells = document.getElementById('block-grid').children;
    const blockSize = 8 / numBlocks;
    let activeParams = 0;

    for(let r=0; r<8; r++) {
        for(let c=0; c<8; c++) {
            const idx = r * 8 + c;
            const cell = cells[idx];

            const blockR = Math.floor(r / blockSize);
            const blockC = Math.floor(c / blockSize);

            if(blockR === blockC) {
                cell.style.backgroundColor = '#fee2e2';
                cell.innerText = 'W';
                cell.style.color = '#b91c1c';
                activeParams++;
            } else {
                cell.style.backgroundColor = 'white';
                cell.innerText = '0';
                cell.style.color = '#cbd5e1';
            }
        }
    }

    const paramText = document.getElementById('block-param-text');
    const total = 64;
    const pct = Math.round((1 - (activeParams/total)) * 100);
    paramText.innerText = `Parameters: ${activeParams} / ${total} (${pct}% reduction)`;
}

// Tab switching functionality
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
    document.getElementById(`tab-${tabId}`).classList.add('active');
    event.target.classList.add('active');
}

// Chart initialization with enhanced datasets
function initChart() {
    const chartCanvas = document.getElementById('resultsChart');
    if (!chartCanvas) return;
    const ctx = chartCanvas.getContext('2d');

    // Enhanced dataset with more benchmark results
    const chartData = {
        labels: ['DistMult', 'ComplEx', 'TransE', 'R-GCN + DistMult', 'R-GCN + ComplEx'],
        datasets: [
            {
                label: 'MRR (Mean Reciprocal Rank)',
                data: [0.241, 0.247, 0.198, 0.248, 0.253],
                backgroundColor: '#c2410c',
                borderColor: '#9a3412',
                borderWidth: 1
            },
            {
                label: 'Hits @ 10',
                data: [0.419, 0.428, 0.380, 0.433, 0.441],
                backgroundColor: '#3f6212',
                borderColor: '#365314',
                borderWidth: 1
            },
            {
                label: 'Hits @ 3',
                data: [0.263, 0.268, 0.221, 0.270, 0.276],
                backgroundColor: '#1e40af',
                borderColor: '#1e3a8a',
                borderWidth: 1
            }
        ]
    };

    new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(30, 41, 59, 0.9)',
                    titleFont: { size: 13 },
                    bodyFont: { size: 12 }
                },
                title: {
                    display: true,
                    text: 'FB15k-237 Link Prediction Results',
                    font: {
                        size: 16,
                        weight: 'bold'
                    },
                    padding: 20
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 0.15,
                    max: 0.48,
                    title: {
                        display: true,
                        text: 'Score',
                        font: {
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(226, 232, 240, 0.5)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 11
                        }
                    }
                }
            },
            interaction: {
                intersect: false,
                mode: 'index'
            }
        }
    });
}

// Initialize performance comparison table
function initPerformanceTable() {
    const tableContainer = document.getElementById('performance-table');
    if (!tableContainer) return;

    const performanceData = [
        { model: 'DistMult', mrr: '0.241', hits10: '0.419', hits3: '0.263', params: '~1.5M' },
        { model: 'ComplEx', mrr: '0.247', hits10: '0.428', hits3: '0.268', params: '~3.0M' },
        { model: 'TransE', mrr: '0.198', hits10: '0.380', hits3: '0.221', params: '~1.5M' },
        { model: 'R-GCN + DistMult', mrr: '0.248', hits10: '0.433', hits3: '0.270', params: '~2.8M' },
        { model: 'R-GCN + ComplEx', mrr: '0.253', hits10: '0.441', hits3: '0.276', params: '~4.3M' }
    ];

    let tableHTML = `
        <table class="perf-table">
            <thead>
                <tr>
                    <th>Model</th>
                    <th>MRR</th>
                    <th>Hits@10</th>
                    <th>Hits@3</th>
                    <th>Parameters</th>
                </tr>
            </thead>
            <tbody>
    `;

    performanceData.forEach(row => {
        const isBest = row.model.includes('R-GCN');
        tableHTML += `
            <tr ${isBest ? 'class="best"' : ''}>
                <td><strong>${row.model}</strong></td>
                <td>${row.mrr}</td>
                <td>${row.hits10}</td>
                <td>${row.hits3}</td>
                <td>${row.params}</td>
            </tr>
        `;
    });

    tableHTML += `
            </tbody>
        </table>
    `;

    tableContainer.innerHTML = tableHTML;
}

// Handle window resize events
function handleResize() {
    const container = document.getElementById('network-container');
    const edges = container.querySelectorAll('.edge-line, .edge-label');
    edges.forEach(e => e.remove());
    nodes.forEach(node => {
        drawEdge(container, 50, 50, node.x, node.y, node.rel, relNames[node.rel]);
    });
    filterNetwork('all');

    const hc = document.getElementById('kg-concept-container');
    hc.innerHTML='';
    createHeroGraph();
}

// Main initialization
window.onload = () => {
    createNetwork();

    createMatrixGrid('basis-1-grid', V1);
    createMatrixGrid('basis-2-grid', V2);
    createMatrixGrid('basis-result-grid', V1, true);
    updateBasisMath();

    initBlockGrid();

    initChart();

    initPerformanceTable();

    initCodeExpandButtons();

    window.addEventListener('resize', handleResize);

    // Initialize Mermaid diagrams first
    if (typeof mermaid !== 'undefined') {
        mermaid.initialize({
            startOnLoad: false,
            theme: 'default',
            securityLevel: 'loose',
            flowchart: {
                useMaxWidth: true,
                htmlLabels: true,
                curve: 'basis'
            }
        });
        mermaid.init(undefined, '.mermaid-diagram');
        
        // Add click to zoom listener for diagrams
        document.querySelectorAll('.mermaid-diagram').forEach(diagram => {
            diagram.onclick = function() {
                openDiagramModal(this.innerHTML);
            };
        });
    }

    // Initialize KaTeX rendering for math formulas, including inside mermaid htmlLabels
    if (typeof renderMathInElement !== 'undefined') {
        renderMathInElement(document.body, {
            delimiters: [
                {left: '$$', right: '$$', display: true},
                {left: '$', right: '$', display: false},
                {left: '\\(', right: '\\)', display: false},
                {left: '\\[', right: '\\]', display: true}
            ],
            throwOnError: false
        });
    }
};

// Modal functions for code expansion
function openModal(title, code) {
    const modal = document.getElementById('code-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalCode = document.getElementById('modal-code');

    modalTitle.textContent = title;
    modalCode.className = 'language-python'; // Ensure it has the class
    modalCode.textContent = code;
    
    if (window.Prism) {
        Prism.highlightElement(modalCode);
    }
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('code-modal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function openDiagramModal(svgContent) {
    const modal = document.getElementById('diagram-modal');
    document.getElementById('diagram-modal-body').innerHTML = svgContent;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeDiagramModal() {
    const modal = document.getElementById('diagram-modal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const codeModal = document.getElementById('code-modal');
    const diagramModal = document.getElementById('diagram-modal');
    
    if (event.target === codeModal) {
        closeModal();
    }
    if (event.target === diagramModal) {
        closeDiagramModal();
    }
}

// Initialize code expand buttons
function initCodeExpandButtons() {
    // RGCNConv Layer code
    const rgcnConvCode = `import torch
from torch_geometric.nn import MessagePassing
import torch.nn.functional as F

# Basis Decomposition Version
class RGCNConv(MessagePassing):
    def __init__(self, in_channels, out_channels, num_relations, num_bases):
        super().__init__(aggr='mean')
        self.in_channels = in_channels
        self.out_channels = out_channels
        self.num_relations = num_relations
        self.num_bases = num_bases

        # Basis Decomposition weights
        self.basis = torch.nn.Parameter(
            torch.Tensor(num_bases, in_channels, out_channels))
        self.att = torch.nn.Parameter(
            torch.Tensor(num_relations, num_bases))
        self.root = torch.nn.Parameter(
            torch.Tensor(in_channels, out_channels))

    def forward(self, x, edge_index, edge_type):
        # Compute relation matrices Wr = sum(a * V)
        # att: [num_relations, num_bases]
        # basis.view(...): [num_bases, in_channels * out_channels]
        w = torch.matmul(self.att, self.basis.view(self.num_bases, -1))
        # w: [num_relations, in_channels, out_channels]
        w = w.view(self.num_relations, self.in_channels, self.out_channels)
        
        # Start message passing
        # x: [num_nodes, in_channels]
        out = self.propagate(edge_index, x=x, edge_type=edge_type, w=w)
        # Root Self-Loop: x: [num_nodes, in_channels], root: [in_channels, out_channels]
        # out: [num_nodes, out_channels]
        out = out + torch.matmul(x, self.root)
        return out

    def message(self, x_j, edge_type, w):
        # Select specific weight matrix for each edge type
        # w: [num_relations, in_channels, out_channels]
        # w_j: [num_edges, in_channels, out_channels]
        w_j = w[edge_type]
        # x_j: [num_edges, in_channels] -> unsqueeze(1): [num_edges, 1, in_channels]
        # bmm result: [num_edges, 1, out_channels] -> squeeze(1): [num_edges, out_channels]
        return torch.bmm(x_j.unsqueeze(1), w_j).squeeze(1)

# Block-Diagonal Decomposition Version
class RGCNConvBlockDiagonal(MessagePassing):
    def __init__(self, in_channels, out_channels, num_relations, num_blocks):
        # Assumes in_channels == out_channels for block-diagonal decomposition
        super().__init__(aggr='mean')
        self.in_channels = in_channels
        self.out_channels = out_channels
        self.num_relations = num_relations
        self.num_blocks = num_blocks
        self.block_size = in_channels // num_blocks

        # Block-diagonal weights: each relation has num_blocks small matrices
        # blocks: [num_relations, num_blocks, block_size, block_size]
        self.blocks = torch.nn.Parameter(
            torch.Tensor(num_relations, num_blocks, self.block_size, self.block_size))
        self.root = torch.nn.Parameter(
            torch.Tensor(in_channels, out_channels))

    def forward(self, x, edge_index, edge_type):
        # Build block-diagonal matrices for each relation
        # w: [num_relations, in_channels, out_channels]
        w = torch.zeros(self.num_relations, self.in_channels, self.out_channels, device=x.device)
        for r in range(self.num_relations):
            for b in range(self.num_blocks):
                start_row = b * self.block_size
                start_col = b * self.block_size
                w[r, start_row:start_row+self.block_size, start_col:start_col+self.block_size] = self.blocks[r, b]
                
        # x: [num_nodes, in_channels]
        # out: [num_nodes, out_channels]
        out = self.propagate(edge_index, x=x, edge_type=edge_type, w=w)
        out = out + torch.matmul(x, self.root)
        return out

    def message(self, x_j, edge_type, w):
        # w_j: [num_edges, in_channels, out_channels]
        # x_j: [num_edges, in_channels]
        # result: [num_edges, out_channels]
        w_j = w[edge_type]
        return torch.bmm(x_j.unsqueeze(1), w_j).squeeze(1)`;

    // Node Classification Model code
    const nodeClassificationCode = `class RGCN_NodeClassification(torch.nn.Module):
    def __init__(self, num_nodes, num_classes, num_rels, bases):
        super().__init__()

        # Initial node embeddings
        self.emb = torch.nn.Embedding(num_nodes, 16)

        # Two R-GCN Layers
        self.conv1 = RGCNConv(16, 16, num_rels, bases)
        self.conv2 = RGCNConv(16, num_classes, num_rels, bases)

    def forward(self, edge_index, edge_type):
        x = self.emb.weight

        x = self.conv1(x, edge_index, edge_type)
        x = F.relu(x)
        x = F.dropout(x, p=0.2, training=self.training)

        x = self.conv2(x, edge_index, edge_type)
        return F.log_softmax(x, dim=1)

# Training loop for node classification
def train_node_classification(model, data, optimizer, epochs=100):
    model.train()

    for epoch in range(epochs):
        optimizer.zero_grad()

        # Forward pass
        log_probs = model(data.edge_index, data.edge_type)

        # Compute loss (only on labeled nodes)
        loss = F.nll_loss(log_probs[data.train_mask], data.y[data.train_mask])

        loss.backward()
        optimizer.step()

        if epoch % 10 == 0:
            val_acc = evaluate_node_classification(model, data)
            print(f'Epoch {epoch}: Loss = {loss.item():.4f}, Val Acc = {val_acc:.4f}')`;

    // Link Prediction Model code
    const linkPredictionCode = `# Link Prediction Model (Encoder-Decoder)
class RGCN_LinkPrediction(torch.nn.Module):
    def __init__(self, num_nodes, hidden_dim, num_rels, bases):
        super().__init__()
        self.encoder = RGCNConv(num_nodes, hidden_dim, num_rels, bases)
        # Decoder could be DistMult, ComplEx, etc.
        self.decoder = DistMult(hidden_dim, num_rels)

    def forward(self, edge_index, edge_type):
        embeddings = self.encoder(edge_index, edge_type)
        return embeddings

# DistMult decoder for link prediction
class DistMult(torch.nn.Module):
    def __init__(self, hidden_dim, num_rels):
        super().__init__()
        self.rel_emb = torch.nn.Embedding(num_rels, hidden_dim)

    def forward(self, head, relation, tail):
        return torch.sum(head * self.rel_emb(relation) * tail, dim=1)

# Training loop for link prediction
def train_link_prediction(model, data, optimizer, epochs=100):
    model.train()

    for epoch in range(epochs):
        optimizer.zero_grad()

        # Get entity embeddings from R-GCN encoder
        embeddings = model(data.edge_index, data.edge_type)

        # Sample positive and negative triples
        pos_triples, neg_triples = sample_triples(data.train_triples, data.num_entities)

        # Score positive and negative triples
        pos_scores = model.decoder(
            embeddings[pos_triples[:, 0]],
            pos_triples[:, 1],
            embeddings[pos_triples[:, 2]]
        )
        neg_scores = model.decoder(
            embeddings[neg_triples[:, 0]],
            neg_triples[:, 1],
            embeddings[neg_triples[:, 2]]
        )

        # Compute margin ranking loss
        loss = F.margin_ranking_loss(
            pos_scores, neg_scores,
            target=torch.ones_like(pos_scores),
            margin=1.0
        )

        loss.backward()
        optimizer.step()

        if epoch % 10 == 0:
            val_mrr = evaluate_link_prediction(model, data.val_triples)
            print(f'Epoch {epoch}: Loss = {loss.item():.4f}, MRR = {val_mrr:.4f}')`;

    // Store codes in data attributes for button click handlers
    document.querySelectorAll('.code-expand-btn').forEach(btn => {
        btn.onclick = function() {
            const codeType = this.getAttribute('data-code-type');
            let title = 'Code Snippet';
            let code = '';

            switch(codeType) {
                case 'rgcn-conv':
                    title = 'R-GCN Convolution Layer';
                    code = rgcnConvCode;
                    break;
                case 'node-classification':
                    title = 'Node Classification Model';
                    code = nodeClassificationCode;
                    break;
                case 'link-prediction':
                    title = 'Link Prediction Model';
                    code = linkPredictionCode;
                    break;
            }

            openModal(title, code);
        };
    });
}

// Helper function to toggle model details
function toggleModelDetails(modelId) {
    const details = document.getElementById(`${modelId}-details`);
    if (details) {
        details.classList.toggle('hidden');
    }
}