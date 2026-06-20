// visualizer.js - DSA algorithm visualizer and code sandbox controller

let currentAlgo = 'sorting'; // 'sorting', 'stackqueue', 'bst', 'graph'
let isAnimating = false;
let animationTimeoutId = null;

// Helper to delay animations
const sleep = (ms) => new Promise(resolve => {
    animationTimeoutId = setTimeout(resolve, ms);
});

// Clean up any ongoing animations/timeouts when view changes
function cleanupAnimation() {
    isAnimating = false;
    if (animationTimeoutId) {
        clearTimeout(animationTimeoutId);
        animationTimeoutId = null;
    }
}

export function renderVisualizer(container) {
    cleanupAnimation();
    
    // Core Layout Structure
    container.innerHTML = `
        <div class="visualizer-workspace">
            <!-- Sidebar Selection & Controls -->
            <div class="visualizer-sidebar">
                <div class="premium-card">
                    <h3 class="card-title" style="margin-bottom:14px;">Select Module</h3>
                    <div class="algo-select-group">
                        <button class="select-btn ${currentAlgo === 'sorting' ? 'active' : ''}" id="btn-algo-sorting">Sorting (Bubble Sort)</button>
                        <button class="select-btn ${currentAlgo === 'stackqueue' ? 'active' : ''}" id="btn-algo-sq">Stack & Queue Mechanics</button>
                        <button class="select-btn ${currentAlgo === 'bst' ? 'active' : ''}" id="btn-algo-bst">Binary Search Tree (BST)</button>
                        <button class="select-btn ${currentAlgo === 'graph' ? 'active' : ''}" id="btn-algo-graph">Graph Traversal (BFS/DFS)</button>
                    </div>
                </div>

                <div class="premium-card" id="visualizer-controls-card">
                    <!-- Controls rendered dynamically based on selected module -->
                </div>
            </div>

            <!-- Visualization Area & Console -->
            <div class="visualizer-panel-main">
                <!-- Sandbox/Canvas Card -->
                <div class="premium-card sandbox-canvas-card">
                    <div class="card-header">
                        <h3 class="card-title" id="canvas-title">Visual Area</h3>
                        <span id="animation-status" style="font-size:0.75rem; color:var(--text-secondary);">Ready</span>
                    </div>
                    <div class="visualizer-canvas-container" id="visualizer-canvas">
                        <!-- Rendered by algorithm renderer -->
                    </div>
                </div>

                <!-- Custom JavaScript Sandbox Compiler -->
                <div class="premium-card" style="padding: 16px;">
                    <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 16px; height: 100%;">
                        <div style="display:flex; flex-direction:column;">
                            <div class="card-header" style="margin-bottom: 8px;">
                                <h4 style="font-size: 0.9rem; font-weight:600;">Custom JS Sandbox Editor</h4>
                                <button class="action-btn" id="run-sandbox-btn">Run JavaScript</button>
                            </div>
                            <textarea id="sandbox-textarea" class="code-textarea" style="padding:10px; font-size:0.8rem; border-radius: var(--radius-sm);" placeholder="Type Javascript code here..."></textarea>
                        </div>
                        <div style="display:flex; flex-direction:column;">
                            <div class="card-header" style="margin-bottom: 8px;">
                                <h4 style="font-size: 0.9rem; font-weight:600;">Sandbox Output Console</h4>
                                <button class="action-btn" id="clear-sandbox-console-btn" style="padding:2px 8px; font-size:0.7rem; border-color:transparent; background:transparent; color:var(--text-secondary);">Clear</button>
                            </div>
                            <div class="terminal-console" id="sandbox-console" style="flex:1; padding:10px; font-size:0.75rem;">
                                <div class="terminal-header">
                                    <div class="terminal-dots">
                                        <div class="terminal-dot red"></div>
                                        <div class="terminal-dot yellow"></div>
                                        <div class="terminal-dot green"></div>
                                    </div>
                                    <span>js-console</span>
                                </div>
                                <div id="console-logs-list" style="overflow-y:auto; flex:1; color:#38bdf8;">
                                    <div>// Console ready. Output of console.log() will print here.</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Hook views button events
    document.getElementById('btn-algo-sorting').addEventListener('click', () => switchAlgo('sorting'));
    document.getElementById('btn-algo-sq').addEventListener('click', () => switchAlgo('stackqueue'));
    document.getElementById('btn-algo-bst').addEventListener('click', () => switchAlgo('bst'));
    document.getElementById('btn-algo-graph').addEventListener('click', () => switchAlgo('graph'));

    // Hook sandbox run
    document.getElementById('run-sandbox-btn').addEventListener('click', runSandboxCode);
    document.getElementById('clear-sandbox-console-btn').addEventListener('click', () => {
        document.getElementById('console-logs-list').innerHTML = '<div>// Console cleared.</div>';
    });

    // Default code templates based on active module
    updateCodeTemplate();
    
    // Initial Render
    renderActiveAlgorithm();
}

function switchAlgo(algoName) {
    cleanupAnimation();
    currentAlgo = algoName;
    
    // Update active button state
    document.querySelectorAll('.select-btn').forEach(btn => {
        if (btn.id.includes(algoName)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    updateCodeTemplate();
    renderActiveAlgorithm();
}

function updateCodeTemplate() {
    const sandboxTextarea = document.getElementById('sandbox-textarea');
    if (!sandboxTextarea) return;

    if (currentAlgo === 'sorting') {
        sandboxTextarea.value = `// Bubble Sort Sandbox
let arr = [64, 34, 25, 12, 22, 11, 90];
console.log("Original Array: " + JSON.stringify(arr));

for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
            let temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;
        }
    }
}
console.log("Sorted Array:   " + JSON.stringify(arr));`;
    } else if (currentAlgo === 'stackqueue') {
        sandboxTextarea.value = `// Stack Operations Sandbox
let stack = [];
console.log("Stack initialized.");

stack.push(10);
console.log("Pushed 10. Stack: " + JSON.stringify(stack));
stack.push(20);
console.log("Pushed 20. Stack: " + JSON.stringify(stack));

let popped = stack.pop();
console.log("Popped: " + popped);
console.log("Stack after pop: " + JSON.stringify(stack));`;
    } else if (currentAlgo === 'bst') {
        sandboxTextarea.value = `// BST Insertion Sandbox
class Node {
    constructor(val) {
        this.value = val;
        this.left = null;
        this.right = null;
    }
}
function insert(root, val) {
    if (!root) return new Node(val);
    if (val < root.value) root.left = insert(root.left, val);
    else root.right = insert(root.right, val);
    return root;
}

let root = insert(null, 50);
insert(root, 30);
insert(root, 70);
console.log("BST Insert complete! Inorder output simulated.");`;
    } else if (currentAlgo === 'graph') {
        sandboxTextarea.value = `// BFS Traversal Sandbox
let adjList = {
    0: [1, 2],
    1: [0, 3, 4],
    2: [0, 5],
    3: [1],
    4: [1, 5],
    5: [2, 4]
};
let visited = new Set();
let queue = [0];
visited.add(0);

console.log("BFS traversal sequence:");
while(queue.length > 0) {
    let curr = queue.shift();
    console.log("Visited node: " + curr);
    for(let neighbor of adjList[curr]) {
        if(!visited.has(neighbor)) {
            visited.add(neighbor);
            queue.push(neighbor);
        }
    }
}`;
    }
}

// Custom code execution sandbox
function runSandboxCode() {
    const code = document.getElementById('sandbox-textarea').value;
    const logList = document.getElementById('console-logs-list');
    
    logList.innerHTML = '<div>// Running script...</div>';
    
    // Capture stdout
    const originalConsoleLog = console.log;
    let outputLogs = [];
    console.log = function(...args) {
        outputLogs.push(args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : arg).join(' '));
    };

    try {
        // Run code safely in block scope
        const executionFn = new Function(code);
        executionFn();
        
        console.log = originalConsoleLog; // Restore console
        
        if (outputLogs.length === 0) {
            logList.innerHTML += `<div style="color:var(--text-secondary);">Script executed successfully with no logs output.</div>`;
        } else {
            outputLogs.forEach(log => {
                const logDiv = document.createElement('div');
                logDiv.textContent = log;
                logList.appendChild(logDiv);
            });
        }
    } catch (err) {
        console.log = originalConsoleLog; // Restore console
        logList.innerHTML += `<div style="color:var(--danger);">Error: ${err.message}</div>`;
    }
    logList.scrollTop = logList.scrollHeight;
}

// -------------------------------------------------------------
// Algorithm Renderers & Animators
// -------------------------------------------------------------
function renderActiveAlgorithm() {
    const controls = document.getElementById('visualizer-controls-card');
    const canvasTitle = document.getElementById('canvas-title');
    const statusText = document.getElementById('animation-status');
    statusText.textContent = 'Ready';
    
    switch (currentAlgo) {
        case 'sorting':
            canvasTitle.textContent = 'Sorting Visualizer (Bubble Sort)';
            renderSortingView(controls);
            break;
        case 'stackqueue':
            canvasTitle.textContent = 'Stack & Queue Sandbox';
            renderStackQueueView(controls);
            break;
        case 'bst':
            canvasTitle.textContent = 'Binary Search Tree Tree-Graph';
            renderBSTView(controls);
            break;
        case 'graph':
            canvasTitle.textContent = 'Graph DFS & BFS Traversals';
            renderGraphView(controls);
            break;
    }
}

// --- 1. Sorting Algorithmic View ---
let sortingArray = [];
function renderSortingView(controls) {
    sortingArray = [54, 23, 76, 12, 38, 92, 45, 60];
    
    controls.innerHTML = `
        <h4 style="font-size:0.95rem; margin-bottom:12px; font-weight:600;">Sorting Controls</h4>
        <div style="display:flex; flex-direction:column; gap:10px;">
            <button class="btn-primary" id="btn-sort-play">Start Bubble Sort</button>
            <button class="select-btn" id="btn-sort-random" style="text-align:center;">Randomize Array</button>
            <div style="font-size:0.75rem; color:var(--text-secondary); line-height:1.4;">
                Yellow highlights comparisons. Emerald represents completed items.
            </div>
        </div>
    `;

    drawSortingBars();

    document.getElementById('btn-sort-play').addEventListener('click', runBubbleSort);
    document.getElementById('btn-sort-random').addEventListener('click', () => {
        cleanupAnimation();
        sortingArray = Array.from({length: 8}, () => Math.floor(Math.random() * 85) + 15);
        drawSortingBars();
    });
}

function drawSortingBars(activeIndices = [], correctIndices = []) {
    const canvas = document.getElementById('visualizer-canvas');
    canvas.innerHTML = '';
    
    const container = document.createElement('div');
    container.className = 'sorting-container';
    
    sortingArray.forEach((val, idx) => {
        const bar = document.createElement('div');
        bar.className = 'sorting-bar';
        bar.style.height = `${val}%`;
        bar.textContent = val;
        bar.setAttribute('data-index', idx);
        
        if (activeIndices.includes(idx)) {
            bar.classList.add('active');
        }
        if (correctIndices.includes(idx)) {
            bar.classList.add('correct');
        }
        container.appendChild(bar);
    });
    
    canvas.appendChild(container);
}

async function runBubbleSort() {
    if (isAnimating) return;
    isAnimating = true;
    const statusText = document.getElementById('animation-status');
    statusText.textContent = 'Sorting...';
    
    let arr = [...sortingArray];
    const n = arr.length;
    let sortedIndices = [];

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (!isAnimating) return;
            
            // Highlight j and j+1 as active comparison
            sortingArray = [...arr];
            drawSortingBars([j, j + 1], sortedIndices);
            await sleep(500);
            
            if (arr[j] > arr[j + 1]) {
                // Swap
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                
                sortingArray = [...arr];
                drawSortingBars([j, j + 1], sortedIndices);
                await sleep(500);
            }
        }
        sortedIndices.push(n - i - 1);
    }
    
    sortingArray = [...arr];
    drawSortingBars([], Array.from({length: n}, (_, i) => i));
    isAnimating = false;
    statusText.textContent = 'Sorted!';
}

// --- 2. Stack & Queue View ---
let sqData = [15, 32, 45];
let dsMode = 'stack'; // 'stack' or 'queue'

function renderStackQueueView(controls) {
    controls.innerHTML = `
        <h4 style="font-size:0.95rem; margin-bottom:12px; font-weight:600;">Data Structure</h4>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:12px;">
            <button class="select-btn ${dsMode === 'stack' ? 'active' : ''}" id="btn-ds-stack" style="padding:6px; font-size:0.8rem; text-align:center;">Stack</button>
            <button class="select-btn ${dsMode === 'queue' ? 'active' : ''}" id="btn-ds-queue" style="padding:6px; font-size:0.8rem; text-align:center;">Queue</button>
        </div>
        
        <h4 style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:6px;">Add Element</h4>
        <input type="number" id="ds-input" class="control-input" value="50" min="1" max="99" style="margin-bottom:12px;">
        
        <div style="display:flex; flex-direction:column; gap:8px;">
            <button class="btn-primary" id="btn-ds-push-enqueue">Insert (Push/Enqueue)</button>
            <button class="select-btn" id="btn-ds-pop-dequeue" style="text-align:center; border-color:var(--danger); color:var(--danger); background:rgba(244,63,94,0.05);">Remove (Pop/Dequeue)</button>
        </div>
    `;

    drawDSBlocks();

    document.getElementById('btn-ds-stack').addEventListener('click', () => {
        dsMode = 'stack';
        switchAlgo('stackqueue');
    });
    document.getElementById('btn-ds-queue').addEventListener('click', () => {
        dsMode = 'queue';
        switchAlgo('stackqueue');
    });

    document.getElementById('btn-ds-push-enqueue').addEventListener('click', () => {
        const val = parseInt(document.getElementById('ds-input').value) || Math.floor(Math.random() * 90) + 10;
        if (sqData.length >= 8) {
            alert("Sandbox full (max 8 elements) for demonstration clarity!");
            return;
        }
        sqData.push(val);
        drawDSBlocks();
    });

    document.getElementById('btn-ds-pop-dequeue').addEventListener('click', () => {
        if (sqData.length === 0) return;
        if (dsMode === 'stack') {
            sqData.pop(); // Remove from end (top of stack)
        } else {
            sqData.shift(); // Remove from beginning (head of queue)
        }
        drawDSBlocks();
    });
}

function drawDSBlocks() {
    const canvas = document.getElementById('visualizer-canvas');
    canvas.innerHTML = '';
    
    const container = document.createElement('div');
    container.className = `ds-container ${dsMode}-view`;
    
    sqData.forEach((val, idx) => {
        const block = document.createElement('div');
        block.className = 'ds-block';
        block.textContent = val;
        block.setAttribute('data-index', idx);
        
        // Add visual labels
        if (dsMode === 'stack') {
            if (idx === sqData.length - 1) {
                block.innerHTML += ` <span style="margin-left: 10px; font-size:0.7rem; color:var(--warning);">← Top</span>`;
            }
        } else {
            if (idx === 0) {
                block.innerHTML += ` <span style="margin-left: 10px; font-size:0.7rem; color:var(--success);">← Front</span>`;
            } else if (idx === sqData.length - 1) {
                block.innerHTML += ` <span style="margin-left: 10px; font-size:0.7rem; color:var(--warning);">← Rear</span>`;
            }
        }

        container.appendChild(block);
    });

    if (sqData.length === 0) {
        container.innerHTML = `<div style="color:var(--text-secondary); font-style:italic;">Data structure is empty</div>`;
    }
    
    canvas.appendChild(container);
}

// --- 3. BST View ---
class BSTNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
    }
}
let bstRoot = null;

function renderBSTView(controls) {
    // Initial Tree
    if (!bstRoot) {
        bstRoot = new BSTNode(50);
        bstRoot.left = new BSTNode(30);
        bstRoot.right = new BSTNode(70);
        bstRoot.left.left = new BSTNode(15);
        bstRoot.left.right = new BSTNode(40);
    }

    controls.innerHTML = `
        <h4 style="font-size:0.95rem; margin-bottom:12px; font-weight:600;">BST Controls</h4>
        <h4 style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:6px;">Add Node Value</h4>
        <input type="number" id="bst-input" class="control-input" value="45" min="1" max="99" style="margin-bottom:12px;">
        <button class="btn-primary" id="btn-bst-insert" style="margin-bottom:12px;">Insert Node</button>
        
        <h4 style="font-size:0.95rem; margin-bottom:12px; font-weight:600; border-top:1px solid var(--border-color); padding-top:12px;">Traversals</h4>
        <div style="display:flex; flex-direction:column; gap:8px;">
            <button class="select-btn" id="btn-bst-inorder" style="text-align:center; padding:8px;">Inorder Traversal</button>
            <button class="select-btn" id="btn-bst-preorder" style="text-align:center; padding:8px;">Preorder Traversal</button>
            <button class="select-btn" id="btn-bst-clear" style="text-align:center; padding:8px; border-color:var(--danger); color:var(--danger); background:none;">Reset Tree</button>
        </div>
        <div id="bst-traverse-output" style="margin-top:12px; font-size:0.8rem; font-family:var(--font-mono); color:var(--primary); word-break:break-all;"></div>
    `;

    drawBST();

    document.getElementById('btn-bst-insert').addEventListener('click', async () => {
        const val = parseInt(document.getElementById('bst-input').value) || Math.floor(Math.random() * 90) + 5;
        await insertBSTNode(val);
    });

    document.getElementById('btn-bst-inorder').addEventListener('click', () => runBSTTraversal('inorder'));
    document.getElementById('btn-bst-preorder').addEventListener('click', () => runBSTTraversal('preorder'));
    
    document.getElementById('btn-bst-clear').addEventListener('click', () => {
        cleanupAnimation();
        bstRoot = new BSTNode(50);
        drawBST();
        document.getElementById('bst-traverse-output').textContent = '';
    });
}

function getTreeDepth(node) {
    if (!node) return 0;
    return 1 + Math.max(getTreeDepth(node.left), getTreeDepth(node.right));
}

function drawBST(highlightedNodeVal = null, visitedNodeVals = []) {
    const canvas = document.getElementById('visualizer-canvas');
    canvas.innerHTML = '';
    
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    svg.setAttribute("class", "chart-svg");
    
    const width = canvas.clientWidth || 500;
    const height = canvas.clientHeight || 300;
    
    // Nodes position list to render after connections
    const nodeDrawList = [];
    const connectionLines = [];
    
    function traverse(node, x, y, dx) {
        if (!node) return;
        
        nodeDrawList.push({ node, x, y });
        
        if (node.left) {
            connectionLines.push({ x1: x, y1: y, x2: x - dx, y2: y + 55 });
            traverse(node.left, x - dx, y + 55, dx * 0.5);
        }
        
        if (node.right) {
            connectionLines.push({ x1: x, y1: y, x2: x + dx, y2: y + 55 });
            traverse(node.right, x + dx, y + 55, dx * 0.5);
        }
    }
    
    // Initial root coordinates
    traverse(bstRoot, width / 2, 40, width / 4.5);
    
    // 1. Draw Lines
    connectionLines.forEach(line => {
        const svgLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
        svgLine.setAttribute("x1", line.x1);
        svgLine.setAttribute("y1", line.y1);
        svgLine.setAttribute("x2", line.x2);
        svgLine.setAttribute("y2", line.y2);
        svgLine.setAttribute("class", "vis-edge-line");
        svg.appendChild(svgLine);
    });
    
    // 2. Draw Circles and Text labels
    nodeDrawList.forEach(item => {
        const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
        
        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", item.x);
        circle.setAttribute("cy", item.y);
        circle.setAttribute("r", 18);
        circle.setAttribute("class", "vis-node-circle");
        
        if (item.node.val === highlightedNodeVal) {
            circle.classList.add('active');
        } else if (visitedNodeVals.includes(item.node.val)) {
            circle.classList.add('visited');
        }
        
        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", item.x);
        text.setAttribute("y", item.y + 4);
        text.setAttribute("fill", "#fff");
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("font-size", "11px");
        text.setAttribute("font-family", "var(--font-mono)");
        text.textContent = item.node.val;
        
        g.appendChild(circle);
        g.appendChild(text);
        svg.appendChild(g);
    });
    
    canvas.appendChild(svg);
}

async function insertBSTNode(val) {
    if (isAnimating) return;
    isAnimating = true;
    const statusText = document.getElementById('animation-status');
    statusText.textContent = `Inserting ${val}...`;

    let parent = null;
    let curr = bstRoot;
    let visited = [];

    // Traverse to search insertion point
    while (curr) {
        statusText.textContent = `Comparing ${val} with node ${curr.val}`;
        drawBST(curr.val, visited);
        await sleep(1000);
        visited.push(curr.val);
        
        parent = curr;
        if (val < curr.val) {
            curr = curr.left;
        } else if (val > curr.val) {
            curr = curr.right;
        } else {
            // Already exists
            statusText.textContent = `Value ${val} already exists!`;
            isAnimating = false;
            drawBST();
            return;
        }
    }

    // Insert
    const newNode = new BSTNode(val);
    if (!bstRoot) {
        bstRoot = newNode;
    } else if (val < parent.val) {
        parent.left = newNode;
    } else {
        parent.right = newNode;
    }

    drawBST(val, visited);
    await sleep(800);
    drawBST();
    
    isAnimating = false;
    statusText.textContent = `Inserted ${val} successfully.`;
}

async function runBSTTraversal(type) {
    if (isAnimating) return;
    isAnimating = true;
    const statusText = document.getElementById('animation-status');
    const out = document.getElementById('bst-traverse-output');
    out.textContent = 'Traversing: ';
    statusText.textContent = 'Traversing tree...';
    
    let path = [];
    
    function inorder(node) {
        if (!node) return;
        inorder(node.left);
        path.push(node);
        inorder(node.right);
    }
    
    function preorder(node) {
        if (!node) return;
        path.push(node);
        preorder(node.left);
        preorder(node.right);
    }
    
    if (type === 'inorder') inorder(bstRoot);
    else preorder(bstRoot);
    
    let visitedVals = [];
    for (let node of path) {
        if (!isAnimating) return;
        
        visitedVals.push(node.val);
        out.textContent = 'Traversing: ' + visitedVals.join(' → ');
        drawBST(node.val, visitedVals);
        await sleep(800);
    }
    
    drawBST(null, visitedVals);
    isAnimating = false;
    statusText.textContent = 'Traversal Completed.';
}

// --- 4. Graph View ---
let graphNodes = [
    { id: 0, label: 'A', x: 80, y: 70 },
    { id: 1, label: 'B', x: 220, y: 50 },
    { id: 2, label: 'C', x: 130, y: 180 },
    { id: 3, label: 'D', x: 300, y: 150 },
    { id: 4, label: 'E', x: 210, y: 250 },
    { id: 5, label: 'F', x: 360, y: 60 }
];

let graphEdges = [
    { from: 0, to: 1 },
    { from: 0, to: 2 },
    { from: 1, to: 3 },
    { from: 1, to: 2 },
    { from: 2, to: 4 },
    { from: 3, to: 4 },
    { from: 3, to: 5 },
    { from: 4, to: 5 }
];

function renderGraphView(controls) {
    controls.innerHTML = `
        <h4 style="font-size:0.95rem; margin-bottom:12px; font-weight:600;">Graph traversals</h4>
        <div style="display:flex; flex-direction:column; gap:10px;">
            <button class="btn-primary" id="btn-graph-bfs">Run BFS (Queue)</button>
            <button class="btn-primary" id="btn-graph-dfs" style="background:var(--secondary);">Run DFS (Stack)</button>
            <button class="select-btn" id="btn-graph-reset" style="text-align:center;">Reset Highlights</button>
            
            <div style="font-size:0.75rem; color:var(--text-secondary); line-height:1.4; margin-top:8px;">
                Starting node is <strong>Node A</strong>. 
                Queue/Stack expansions are printed dynamically.
            </div>
        </div>
        <div id="graph-traverse-logs" style="margin-top:12px; font-size:0.8rem; font-family:var(--font-mono); color:var(--secondary); word-break:break-all;"></div>
    `;

    drawGraph();

    document.getElementById('btn-graph-bfs').addEventListener('click', () => runGraphTraversal('bfs'));
    document.getElementById('btn-graph-dfs').addEventListener('click', () => runGraphTraversal('dfs'));
    document.getElementById('btn-graph-reset').addEventListener('click', () => {
        cleanupAnimation();
        drawGraph();
        document.getElementById('graph-traverse-logs').textContent = '';
    });
}

function drawGraph(activeNodeId = null, visitedNodeIds = [], activeEdge = null) {
    const canvas = document.getElementById('visualizer-canvas');
    canvas.innerHTML = '';
    
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    svg.setAttribute("class", "chart-svg");
    
    const width = canvas.clientWidth || 500;
    const height = canvas.clientHeight || 300;
    
    // Scale nodes based on canvas size dynamically
    const scaleX = width / 440;
    const scaleY = height / 300;

    // 1. Draw Edges
    graphEdges.forEach(edge => {
        const fromNode = graphNodes.find(n => n.id === edge.from);
        const toNode = graphNodes.find(n => n.id === edge.to);
        
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", fromNode.x * scaleX);
        line.setAttribute("y1", fromNode.y * scaleY);
        line.setAttribute("x2", toNode.x * scaleX);
        line.setAttribute("y2", toNode.y * scaleY);
        line.setAttribute("class", "vis-edge-line");
        
        if (activeEdge && 
            ((activeEdge.from === edge.from && activeEdge.to === edge.to) ||
             (activeEdge.from === edge.to && activeEdge.to === edge.from))) {
            line.classList.add('highlighted');
        }
        svg.appendChild(line);
    });

    // 2. Draw Nodes
    graphNodes.forEach(node => {
        const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
        
        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", node.x * scaleX);
        circle.setAttribute("cy", node.y * scaleY);
        circle.setAttribute("r", 20);
        circle.setAttribute("class", "vis-node-circle");
        
        if (node.id === activeNodeId) {
            circle.classList.add('active');
        } else if (visitedNodeIds.includes(node.id)) {
            circle.classList.add('visited');
        }
        
        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", node.x * scaleX);
        text.setAttribute("y", node.y * scaleY + 4);
        text.setAttribute("fill", "#fff");
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("font-size", "12px");
        text.setAttribute("font-family", "var(--font-sans)");
        text.setAttribute("font-weight", "600");
        text.textContent = node.label;
        
        g.appendChild(circle);
        g.appendChild(text);
        svg.appendChild(g);
    });

    canvas.appendChild(svg);
}

async function runGraphTraversal(type) {
    if (isAnimating) return;
    isAnimating = true;
    const statusText = document.getElementById('animation-status');
    const logs = document.getElementById('graph-traverse-logs');
    
    logs.innerHTML = '';
    statusText.textContent = `Running ${type.toUpperCase()}...`;

    const adj = {};
    graphNodes.forEach(n => adj[n.id] = []);
    graphEdges.forEach(e => {
        adj[e.from].push(e.to);
        adj[e.to].push(e.from);
    });

    let visited = [];
    let queue = [0]; // Start at A (id 0)
    let parentMap = {};

    if (type === 'bfs') {
        let visitedSet = new Set([0]);
        while (queue.length > 0) {
            if (!isAnimating) return;
            
            let curr = queue.shift();
            visited.push(curr);
            
            let currLabel = graphNodes.find(n => n.id === curr).label;
            logs.innerHTML += `<div>Visited Node: <strong>${currLabel}</strong></div>`;
            
            let edge = parentMap[curr] !== undefined ? { from: parentMap[curr], to: curr } : null;
            drawGraph(curr, visited, edge);
            await sleep(1000);

            for (let neighbor of adj[curr]) {
                if (!visitedSet.has(neighbor)) {
                    visitedSet.add(neighbor);
                    parentMap[neighbor] = curr;
                    queue.push(neighbor);
                }
            }
        }
    } else {
        // DFS using an explicit stack
        let stack = [0];
        let visitedSet = new Set();
        
        while (stack.length > 0) {
            if (!isAnimating) return;
            
            let curr = stack.pop();
            
            if (visitedSet.has(curr)) continue;
            visitedSet.add(curr);
            visited.push(curr);
            
            let currLabel = graphNodes.find(n => n.id === curr).label;
            logs.innerHTML += `<div>Visited Node: <strong>${currLabel}</strong></div>`;
            
            let edge = parentMap[curr] !== undefined ? { from: parentMap[curr], to: curr } : null;
            drawGraph(curr, visited, edge);
            await sleep(1000);

            for (let neighbor of adj[curr]) {
                if (!visitedSet.has(neighbor)) {
                    parentMap[neighbor] = curr;
                    stack.push(neighbor);
                }
            }
        }
    }

    drawGraph(null, visited, null);
    isAnimating = false;
    statusText.textContent = `${type.toUpperCase()} Completed.`;
}
