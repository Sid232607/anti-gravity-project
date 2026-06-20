// curriculum.js - Curriculum exploration, note resources, and lecture video views

let selectedLessonId = 'intro-big-o';
let isPlayingVideo = false;
let videoTimerInterval = null;
let videoProgressPercent = 0;

// Detailed algorithmic study notes database
const studyNotesDatabase = {
    'intro-big-o': {
        title: 'Big O Notation & Complexity Analysis',
        summary: 'Learn how to analyze algorithm efficiency in terms of Time and Space complexity, focusing on growth metrics.',
        content: `<h5>1. What is Big O Notation?</h5>
        <p>Big O describes the worst-case scenario of an algorithm's growth rate in terms of execution steps relative to input size <code>N</code>.</p>
        
        <h5>2. Common Complexity Ranks</h5>
        <ul>
            <li><strong>O(1) - Constant Time</strong>: Operations that take the same time regardless of input size (e.g., array index lookup).</li>
            <li><strong>O(log N) - Logarithmic Time</strong>: Problem size is halved at each step (e.g., Binary Search).</li>
            <li><strong>O(N) - Linear Time</strong>: Loop traversing the input once (e.g., linear search).</li>
            <li><strong>O(N log N) - Linearithmic Time</strong>: Divide-and-conquer sorting (e.g., Merge Sort, Quick Sort).</li>
            <li><strong>O(N<sup>2</sup>) - Quadratic Time</strong>: Nested loops (e.g., Bubble Sort, Matrix comparisons).</li>
        </ul>
        
        <h5>3. JavaScript Big O Example</h5>
        <pre style="background:#09090b; padding:10px; border-radius:4px; font-family:var(--font-mono); font-size:0.75rem; border:1px solid var(--border-color); color:#38bdf8; margin:10px 0;">
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) { // Runs N times -> O(N)
        if (arr[i] === target) return i;
    }
    return -1;
}</pre>`
    },
    'array-basics': {
        title: 'Dynamic Arrays & Operations',
        summary: 'Explore array allocations, capacity expansions, and index insertion/deletion cost factors.',
        content: `<h5>1. Memory Contiguity</h5>
        <p>Arrays allocate a contiguous block of memory. This allows <code>O(1)</code> access speeds via index offsets: <code>Address = BaseAddress + index * Size</code>.</p>
        
        <h5>2. Insertion and Deletion Costs</h5>
        <ul>
            <li><strong>Push (End)</strong>: Amortized <code>O(1)</code> time. Requires capacity check.</li>
            <li><strong>Insert (Start/Middle)</strong>: <code>O(N)</code> time. Requires shifting remaining elements to the right.</li>
            <li><strong>Pop (End)</strong>: <code>O(1)</code> time. Decreases size tracker.</li>
        </ul>
        
        <h5>3. Dynamic Array Expansion</h5>
        <p>When capacity fills, the engine allocates a new array double the original size and copies elements. This happens in <code>O(N)</code> but because it happens infrequently (every N steps), the cost amortizes to <code>O(1)</code>.</p>`
    },
    'two-pointer-technique': {
        title: 'Two-Pointer Algorithms & Applications',
        summary: 'Understand pointer scanning from edges or sliding steps to achieve optimal O(N) array solutions.',
        content: `<h5>1. Core Concept</h5>
        <p>Instead of using nested loops leading to <code>O(N<sup>2</sup>)</code>, we maintain two reference points (pointers) scanning arrays from opposite ends or at differing offsets.</p>
        
        <h5>2. Common Scenarios</h5>
        <ul>
            <li><strong>Opposite Ends Scanning</strong>: Left starts at 0, Right starts at N-1. Move inwards based on value target (e.g., Two Sum on sorted array).</li>
            <li><strong>Fast & Slow Pointers</strong>: One pointer moves double the speed of another (e.g., Linked List cycle detection).</li>
        </ul>
        
        <h5>3. Reverse Array Example</h5>
        <pre style="background:#09090b; padding:10px; border-radius:4px; font-family:var(--font-mono); font-size:0.75rem; border:1px solid var(--border-color); color:#38bdf8; margin:10px 0;">
function reverse(arr) {
    let left = 0;
    let right = arr.length - 1;
    while (left < right) {
        let temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
    return arr;
}</pre>`
    },
    'sliding-window-patterns': {
        title: 'Sliding Window Subarray Processing',
        summary: 'Optimize nested subarray window searches into linear traversals by shifting index bounds.',
        content: `<h5>1. Sliding Window Rationale</h5>
        <p>Applicable for problems searching contiguous subarrays. Instead of recalculating overlapping regions, we subtract elements leaving the window and add elements entering the window.</p>
        
        <h5>2. Fixed vs Dynamic Windows</h5>
        <ul>
            <li><strong>Fixed size</strong>: Window width is constant. Shift window from left to right.</li>
            <li><strong>Dynamic size</strong>: Expand window on right to meet criteria, contract left to maintain constraints.</li>
        </ul>`
    },
    'linked-list-structure': {
        title: 'Linked List Structural Mechanics',
        summary: 'Linked Nodes vs Array allocations. Traversals, reference chains, and custom node implementations.',
        content: `<h5>1. Node Reference Chains</h5>
        <p>Linked Lists consist of nodes scattered in memory, where each node points to the next node's memory address. Accessing index <code>K</code> requires traversing <code>K</code> references, taking <code>O(N)</code> time.</p>
        
        <h5>2. Operations Tradeoff</h5>
        <ul>
            <li><strong>Insert at head</strong>: <code>O(1)</code> time. Just point new node to head and update head pointer.</li>
            <li><strong>Search/Access</strong>: <code>O(N)</code> traversal.</li>
        </ul>`
    },
    'cycle-detection': {
        title: 'Floyd\'s Cycle Finding Algorithm',
        summary: 'Learn to detect reference loops in list systems using double-speed pointer collisions.',
        content: `<h5>1. Floyd\'s Cycle Detection (Tortoise and Hare)</h5>
        <p>We maintain two pointers: a slow pointer moving 1 step per cycle, and a fast pointer moving 2 steps. If a cycle exists, they are guaranteed to collide.</p>
        
        <h5>2. Mechanics Proof</h5>
        <p>Once the slow pointer enters the loop, the fast pointer is at distance <code>D</code> from it. With each iteration, the distance reduces by 1 step. Collision happens in <code>O(LoopSize)</code>.</p>`
    },
    'monotonic-stack': {
        title: 'Monotonic Stacks & Applications',
        summary: 'Solving Next Greater Element problems in linear time using sorted stack storage.',
        content: `<h5>1. Definition</h5>
        <p>A stack that maintains its elements in sorted order (strictly increasing or decreasing) by popping elements that violate the sorting condition before pushing a new value.</p>
        
        <h5>2. Next Greater Element Algorithm</h5>
        <p>Traverse array, pushing indices to stack. Pop indices when current element is larger than index-value. Popped index next greater element is the current element.</p>`
    },
    'binary-tree-traversals': {
        title: 'Binary Tree Traversals (DFS & BFS)',
        summary: 'Preorder, Inorder, and Postorder recursive routes for tree structures.',
        content: `<h5>1. Depth-First Traversals</h5>
        <ul>
            <li><strong>Preorder (Root, Left, Right)</strong>: Used to copy or serialize trees.</li>
            <li><strong>Inorder (Left, Root, Right)</strong>: Returns values in sorted order for BSTs.</li>
            <li><strong>Postorder (Left, Right, Root)</strong>: Used for deletion or calculating bottom-up properties (like height).</li>
        </ul>`
    },
    'bst-operations': {
        title: 'BST Operations (Insert, Search, Delete)',
        summary: 'Detailed binary tree splits, binary search steps, and node replacement steps.',
        content: `<h5>1. Binary Search Tree Property</h5>
        <p>For every node, all values in its left subtree are smaller, and all values in its right subtree are larger.</p>
        
        <h5>2. Performance Big O</h5>
        <ul>
            <li><strong>Average Case</strong>: <code>O(log N)</code> search/insert.</li>
            <li><strong>Worst Case (Skewed Tree)</strong>: <code>O(N)</code>. Requires self-balancing trees like AVL or Red-Black trees to guarantee log N behavior.</li>
        </ul>`
    },
    'bfs-dfs-graphs': {
        title: 'Graph Breadth-First & Depth-First Search',
        summary: 'Queue vs Stack based node traversal exploration across graph matrices.',
        content: `<h5>1. Breadth-First Search (BFS)</h5>
        <p>Uses a **Queue** (FIFO). Explores neighbors level-by-level. Guarantees finding the shortest path in unweighted graphs.</p>
        
        <h5>2. Depth-First Search (DFS)</h5>
        <p>Uses a **Stack** (LIFO) or recursion. Explores deep along a path before backtracking. Ideal for topological sort or cycle detection.</p>`
    },
    'dijkstras-algorithm': {
        title: 'Dijkstra\'s Shortest Path Algorithm',
        summary: 'Greedy single-source shortest path mapping on weighted graphs.',
        content: `<h5>1. Dijkstra\'s Concept</h5>
        <p>Finds the shortest paths from a single source node to all other nodes in a weighted graph with non-negative edge weights.</p>
        
        <h5>2. Algorithm Flow</h5>
        <p>Maintains a distance list initialized to infinity. Uses a Priority Queue to repeatedly extract the node with minimum distance and relax all its outgoing edges.</p>`
    },
    'dp-memoization': {
        title: 'Introduction to Dynamic Programming',
        summary: 'Top-down Memoization vs Bottom-up Tabulation for overlapping problems.',
        content: `<h5>1. Overlapping Subproblems & Optimal Substructure</h5>
        <p>Dynamic programming is used when a problem is composed of smaller subproblems that are solved repeatedly (e.g. Fibonacci, Edit Distance).</p>
        
        <h5>2. Memoization vs Tabulation</h5>
        <ul>
            <li><strong>Memoization (Top-down)</strong>: Cache recursive function outputs.</li>
            <li><strong>Tabulation (Bottom-up)</strong>: Solve from base cases upwards filling a table.</li>
        </ul>`
    }
};

export function renderCurriculum(container) {
    // Generate Left Accordion Modules list
    let modulesHTML = '';
    window.AppState.curriculum.forEach((mod, modIdx) => {
        let lessonsListHTML = '';
        mod.lessons.forEach(les => {
            const isCompleted = les.completed;
            let statusPill = `<span class="progress-pill locked">Locked</span>`;
            
            // Check completed or ready
            if (isCompleted) {
                statusPill = `<span class="progress-pill completed">✓ Done</span>`;
            } else {
                statusPill = `<span class="progress-pill" style="background:rgba(99,102,241,0.1); color:var(--primary); cursor:pointer;">Ready</span>`;
            }

            lessonsListHTML += `
                <div class="lesson-row" data-id="${les.id}" style="${les.id === selectedLessonId ? 'border:1px solid var(--primary); background:rgba(99,102,241,0.03);' : ''}">
                    <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:0.8rem; color:var(--text-secondary);">${les.duration}</span>
                        <a style="font-size:0.85rem; font-weight:500; cursor:pointer; color:${les.id === selectedLessonId ? 'white' : 'var(--text-secondary)'};">${les.title}</a>
                    </div>
                    ${statusPill}
                </div>
            `;
        });

        // First module open by default
        const isOpen = modIdx === 0 ? 'open' : '';

        modulesHTML += `
            <div class="accordion-item ${isOpen}" id="mod-accordion-${mod.id}">
                <div class="accordion-trigger" data-module="${mod.id}">
                    <h4 style="font-size:0.95rem; font-weight:600;">${mod.title}</h4>
                    <span class="accordion-arrow" style="font-size:0.75rem; color:var(--text-secondary); transition:transform 0.2s;">${isOpen ? '▲' : '▼'}</span>
                </div>
                <div class="accordion-content">
                    ${lessonsListHTML}
                </div>
            </div>
        `;
    });

    const activeLessonNotes = studyNotesDatabase[selectedLessonId] || { title: 'No Lesson Selected', summary: '', content: '<p>Please select a lesson to view resources.</p>' };

    // Set layout
    container.innerHTML = `
        <div class="grid-2-1" style="height: calc(100vh - var(--header-height) - 64px); margin-bottom: 0;">
            <!-- Left Side Syllabus Modules -->
            <div class="premium-card" style="overflow-y:auto; display:flex; flex-direction:column; gap:16px;">
                <div class="card-header">
                    <h3 class="card-title">Syllabus Chapters</h3>
                </div>
                <div style="flex:1;">
                    ${modulesHTML}
                </div>
            </div>

            <!-- Right Side Lesson Viewer -->
            <div style="display:grid; grid-template-rows: 240px 1fr; gap:20px; height:100%; overflow:hidden;">
                <!-- Row 1: Mock Video Player -->
                <div class="premium-card" style="padding:0;">
                    <div class="video-player-container" id="video-container">
                        ${isPlayingVideo ? `
                            <!-- Playing state -->
                            <div style="width:100%; height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center; background:linear-gradient(135deg, #09090b, #121214);">
                                <div class="status-badge live" style="margin-bottom:12px;">🔴 PLAYING LECTURE</div>
                                <h4 style="font-size:1.05rem; font-weight:600; margin-bottom:6px; color:#fff;" id="video-playing-title">${activeLessonNotes.title}</h4>
                                <div style="font-family:var(--font-mono); font-size:0.8rem; color:var(--primary);" id="video-playing-timer">Time elapsed: 00:05 / 24:12</div>
                                
                                <div style="width:70%; height:4px; background:rgba(255,255,255,0.1); border-radius:2px; margin-top:20px; position:relative; overflow:hidden;">
                                    <div style="position:absolute; left:0; top:0; height:100%; width:${videoProgressPercent}%; background:var(--primary); transition:width 1s linear;"></div>
                                </div>
                                
                                <div class="mock-video-overlay" style="opacity: 1;">
                                    <button class="action-btn" id="btn-video-pause" style="width:auto;">Pause Session</button>
                                    <span style="font-size:0.75rem; color:var(--text-secondary);">Simulating video playback...</span>
                                </div>
                            </div>
                        ` : `
                            <!-- Thumbnail / Stopped state -->
                            <div style="width:100%; height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center; background:linear-gradient(135deg, #1e1b4b, #09090b);">
                                <h4 style="font-size:1.1rem; font-weight:700; color:white; text-align:center; max-width:80%; text-shadow:0 2px 4px rgba(0,0,0,0.8);">${activeLessonNotes.title}</h4>
                                <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:4px;">Lecture Recording | Play replay</p>
                                
                                <div class="play-center-btn" id="btn-video-play">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                                </div>
                            </div>
                        `}
                    </div>
                </div>

                <!-- Row 2: Study Notes & Resources -->
                <div class="premium-card" style="display:flex; flex-direction:column; overflow:hidden;">
                    <div class="card-header" style="border-bottom:1px solid var(--border-color); padding-bottom:12px; margin-bottom:16px;">
                        <div>
                            <h3 style="font-size:1.1rem; font-weight:600;" id="notes-title">${activeLessonNotes.title}</h3>
                            <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:2px;" id="notes-summary">${activeLessonNotes.summary}</p>
                        </div>
                        <div style="display:flex; gap:8px;">
                            <button class="action-btn" id="btn-download-slides" style="padding:4px 10px;">Download Slides</button>
                        </div>
                    </div>
                    <div style="flex:1; overflow-y:auto; line-height:1.6;" class="detail-list" id="notes-content">
                        ${activeLessonNotes.content}
                    </div>
                </div>
            </div>
        </div>
    `;

    // Hook accordion triggers
    document.querySelectorAll('.accordion-trigger').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            const accordionItem = e.currentTarget.parentElement;
            const arrow = e.currentTarget.querySelector('.accordion-arrow');
            
            if (accordionItem.classList.contains('open')) {
                accordionItem.classList.remove('open');
                arrow.textContent = '▼';
            } else {
                accordionItem.classList.add('open');
                arrow.textContent = '▲';
            }
        });
    });

    // Hook lesson rows
    document.querySelectorAll('.lesson-row').forEach(row => {
        row.addEventListener('click', (e) => {
            const rowElem = e.currentTarget;
            selectedLessonId = rowElem.getAttribute('data-id');
            // Clean up ongoing video
            stopVideoTimer();
            isPlayingVideo = false;
            
            // Re-render
            window.navigateTo('curriculum');
        });
    });

    // Hook video play/pause buttons
    if (isPlayingVideo) {
        document.getElementById('btn-video-pause').addEventListener('click', () => {
            stopVideoTimer();
            isPlayingVideo = false;
            window.navigateTo('curriculum');
        });
    } else {
        const playBtn = document.getElementById('btn-video-play');
        if (playBtn) {
            playBtn.addEventListener('click', () => {
                isPlayingVideo = true;
                videoProgressPercent = 5;
                startVideoTimer();
                window.navigateTo('curriculum');
            });
        }
    }

    // Hook download slides button
    document.getElementById('btn-download-slides').addEventListener('click', () => {
        alert(`Lecture slides downloaded for: ${activeLessonNotes.title}`);
    });
}

function startVideoTimer() {
    stopVideoTimer();
    let secondsElapsed = 5;
    
    videoTimerInterval = setInterval(() => {
        secondsElapsed += 1;
        videoProgressPercent = Math.min(100, Math.floor((secondsElapsed / 1452) * 100) + 5);
        
        const minutes = String(Math.floor(secondsElapsed / 60)).padStart(2, '0');
        const seconds = String(secondsElapsed % 60).padStart(2, '0');
        
        const timerElem = document.getElementById('video-playing-timer');
        if (timerElem) {
            timerElem.textContent = `Time elapsed: ${minutes}:${seconds} / 24:12`;
        }
    }, 1000);
}

function stopVideoTimer() {
    if (videoTimerInterval) {
        clearInterval(videoTimerInterval);
        videoTimerInterval = null;
    }
}
