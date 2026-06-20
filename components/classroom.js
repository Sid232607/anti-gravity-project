// classroom.js - Live Classroom Session simulator view

let activeTab = 'whiteboard'; // 'whiteboard' or 'editor'
let isDrawing = false;
let drawColor = '#6366f1';
let drawSize = 4;
let lastX = 0;
let lastY = 0;
let whiteboardHistory = [];

export function renderClassroom(container) {
    const isInstructor = window.AppState.role === 'instructor';
    
    // Generate video feeds HTML
    let videoFeedsHTML = `
        <!-- Instructor Feed -->
        <div class="video-cell ${window.AppState.classroom.instructorActive ? 'active-speaker' : ''}" id="video-instructor">
            <div class="video-feed">
                <div class="video-avatar" style="background:var(--success-glow); border-color:var(--success); color:var(--success);">VS</div>
            </div>
            <div class="video-name">Dr. Vivek Sharma (Instructor)</div>
            <div class="video-mic-status">🎙️</div>
        </div>
    `;
    
    // Student feeds
    window.AppState.classroom.students.forEach((student, idx) => {
        // Adjust display name depending on role
        let name = student.name;
        if (student.name.includes('Siddharth') && isInstructor) {
            name = 'Siddharth';
        }
        
        let micIcon = student.mic === 'active' ? '🎙️' : '🔇';
        let speakerGlow = student.activeSpeaker ? 'active-speaker' : '';
        let handRaisedGlow = student.handRaised ? 'style="border-color: var(--warning); box-shadow: 0 0 12px var(--warning);"' : '';
        
        videoFeedsHTML += `
            <div class="video-cell ${speakerGlow}" ${handRaisedGlow} id="student-video-${idx}">
                <div class="video-feed">
                    <div class="video-avatar">${student.name.charAt(0)}</div>
                    ${student.handRaised ? '<div style="position:absolute; top:8px; left:8px; font-size:1.1rem; background:rgba(0,0,0,0.6); padding:2px; border-radius:4px;">✋</div>' : ''}
                </div>
                <div class="video-name">${name}</div>
                <div class="video-mic-status">${micIcon}</div>
            </div>
        `;
    });

    // Main layout
    container.innerHTML = `
        <div class="classroom-grid">
            <!-- Left Side main class area -->
            <div class="classroom-main">
                <!-- Row 1: Student Cameras -->
                <div class="video-grid">
                    ${videoFeedsHTML}
                </div>

                <!-- Row 2: Shared Whiteboard / Editor Box -->
                <div class="premium-card" style="padding: 0; display:flex; flex-direction:column; overflow:hidden;">
                    <div class="whiteboard-toolbar">
                        <div class="toolbar-group">
                            <button class="role-btn ${activeTab === 'whiteboard' ? 'active' : ''}" id="tab-btn-whiteboard">Whiteboard Canvas</button>
                            <button class="role-btn ${activeTab === 'editor' ? 'active' : ''}" id="tab-btn-editor">Code-Sync Workspace</button>
                        </div>

                        <!-- Conditionally render whiteboard controls if tab is active -->
                        <div class="toolbar-group" id="whiteboard-tools" style="display: ${activeTab === 'whiteboard' ? 'flex' : 'none'};">
                            <!-- Color circles -->
                            <div class="color-dot active" data-color="#6366f1" style="background-color: #6366f1;"></div>
                            <div class="color-dot" data-color="#8b5cf6" style="background-color: #8b5cf6;"></div>
                            <div class="color-dot" data-color="#10b981" style="background-color: #10b981;"></div>
                            <div class="color-dot" data-color="#f43f5e" style="background-color: #f43f5e;"></div>
                            <div class="color-dot" data-color="#f59e0b" style="background-color: #f59e0b;"></div>
                            <div class="color-dot" data-color="#ffffff" style="background-color: #ffffff;"></div>
                            
                            <div style="width: 1px; height: 20px; background: var(--border-color); margin: 0 8px;"></div>
                            
                            <button class="tool-btn" id="wb-tool-draw" title="Draw brush" class="active">✏️</button>
                            <button class="tool-btn" id="wb-tool-eraser" title="Eraser">🧹</button>
                            <button class="tool-btn" id="wb-tool-clear" title="Clear board">🗑️</button>
                        </div>

                        <div class="toolbar-group" id="editor-actions" style="display: ${activeTab === 'editor' ? 'flex' : 'none'};">
                            ${isInstructor ? 
                                `<button class="action-btn" id="btn-sync-code">Sync Code with Students</button>` :
                                `<button class="action-btn" id="btn-copy-sandbox">Copy to Sandbox</button>
                                 <span style="font-size:0.75rem; color:var(--text-secondary); animation:pulse-glow 1.5s infinite; padding:4px 8px; border-radius:12px;">● Syncing with Instructor</span>`
                            }
                        </div>
                    </div>

                    <!-- Sandbox View containers -->
                    <div style="flex:1; position:relative;">
                        <canvas class="whiteboard-canvas" id="classroom-canvas" style="display: ${activeTab === 'whiteboard' ? 'block' : 'none'};"></canvas>
                        
                        <div id="classroom-editor-container" style="display: ${activeTab === 'editor' ? 'flex' : 'none'}; flex-direction:column; height: 100%;">
                            <div class="editor-header" style="border-radius:0;">
                                <span style="font-family:var(--font-mono); font-size:0.8rem; color:var(--text-secondary);">bst_traversals.js</span>
                            </div>
                            <textarea id="classroom-editor-textarea" class="code-textarea" style="border-radius:0; flex:1;" ${isInstructor ? '' : 'readonly'}>${window.AppState.classroom.sharedCode}</textarea>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Side chat / actions list -->
            <div class="premium-card chat-drawer" style="padding: 0;">
                <div class="card-header" style="padding: 12px 16px; border-bottom:1px solid var(--border-color); margin:0;">
                    <h3 class="card-title">Classroom Live Chat</h3>
                    <span style="font-size: 0.7rem; color: var(--success);">● Active</span>
                </div>
                
                <div class="chat-messages" id="classroom-chat-list">
                    <!-- Prepopulated messages -->
                </div>
                
                <!-- Bottom controls -->
                <div style="border-top:1px solid var(--border-color); padding:12px; display:flex; flex-direction:column; gap:8px;">
                    <!-- Student quick actions -->
                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
                        <button class="select-btn" id="btn-class-mute" style="padding:6px; font-size:0.75rem; text-align:center;">Unmute Mic</button>
                        <button class="select-btn" id="btn-class-hand" style="padding:6px; font-size:0.75rem; text-align:center; border-color:var(--warning); color:var(--warning);">✋ Raise Hand</button>
                    </div>
                    
                    <div class="chat-input-area" style="padding:0; border-top:none;">
                        <input type="text" class="chat-input" id="class-chat-input" placeholder="Type a message to the class...">
                        <button class="btn-primary" id="btn-send-message" style="width:auto; padding:0 14px;">Send</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Hook tab switches
    document.getElementById('tab-btn-whiteboard').addEventListener('click', () => switchTab('whiteboard'));
    document.getElementById('tab-btn-editor').addEventListener('click', () => switchTab('editor'));

    // Render Chat message history
    renderChatHistory();

    // Hook chat messages
    document.getElementById('btn-send-message').addEventListener('click', sendChatMessage);
    document.getElementById('class-chat-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendChatMessage();
    });

    // Hook mic and hand raising buttons
    document.getElementById('btn-class-mute').addEventListener('click', toggleMic);
    document.getElementById('btn-class-hand').addEventListener('click', raiseHand);

    // Setup canvas
    setupWhiteboard();
    
    // Hook Editor buttons
    if (isInstructor) {
        document.getElementById('btn-sync-code').addEventListener('click', () => {
            const currentCode = document.getElementById('classroom-editor-textarea').value;
            window.AppState.classroom.sharedCode = currentCode;
            alert("Success: Synchronized code changes to all students!");
        });
    } else {
        document.getElementById('btn-copy-sandbox').addEventListener('click', () => {
            alert("Code copied to sandbox clipboard! Switch to the 'DSA Visualizer' page and paste inside the custom editor.");
        });
    }
}

function switchTab(tab) {
    activeTab = tab;
    
    const whiteboardBtn = document.getElementById('tab-btn-whiteboard');
    const editorBtn = document.getElementById('tab-btn-editor');
    const whiteboardTools = document.getElementById('whiteboard-tools');
    const editorActions = document.getElementById('editor-actions');
    const canvas = document.getElementById('classroom-canvas');
    const editorContainer = document.getElementById('classroom-editor-container');

    if (tab === 'whiteboard') {
        whiteboardBtn.classList.add('active');
        editorBtn.classList.remove('active');
        whiteboardTools.style.display = 'flex';
        editorActions.style.display = 'none';
        canvas.style.display = 'block';
        editorContainer.style.display = 'none';
        // Redraw on canvas tab load
        redrawWhiteboard();
    } else {
        editorBtn.classList.add('active');
        whiteboardBtn.classList.remove('active');
        whiteboardTools.style.display = 'none';
        editorActions.style.display = 'flex';
        canvas.style.display = 'none';
        editorContainer.style.display = 'flex';
    }
}

function renderChatHistory() {
    const chatList = document.getElementById('classroom-chat-list');
    chatList.innerHTML = '';
    
    window.AppState.classroom.chatHistory.forEach(msg => {
        const bubble = document.createElement('div');
        const isSelf = msg.sender.includes('Siddharth');
        const roleClass = msg.role === 'instructor' ? 'instructor' : 'student';
        
        bubble.className = `chat-bubble ${roleClass}`;
        if (isSelf) {
            bubble.style.alignSelf = 'flex-end';
        }
        
        bubble.innerHTML = `
            <div class="bubble-meta" style="${isSelf ? 'text-align:right;' : ''}">
                <strong>${msg.sender}</strong> (${msg.role}) • ${msg.time}
            </div>
            <div class="bubble-content">
                ${msg.text}
            </div>
        `;
        chatList.appendChild(bubble);
    });
    chatList.scrollTop = chatList.scrollHeight;
}

function sendChatMessage() {
    const input = document.getElementById('class-chat-input');
    const msgText = input.value.trim();
    if (!msgText) return;

    const date = new Date();
    const timeStr = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

    const newMsg = {
        id: window.AppState.classroom.chatHistory.length + 1,
        sender: window.AppState.role === 'student' ? 'Siddharth (You)' : 'Dr. Vivek Sharma (You)',
        role: window.AppState.role,
        text: msgText,
        time: timeStr
    };

    window.AppState.classroom.chatHistory.push(newMsg);
    input.value = '';
    renderChatHistory();

    // Simulated response from instructor/students to make the classroom feel alive!
    setTimeout(() => {
        let responseMsg = '';
        let responder = 'Dr. Vivek Sharma';
        let role = 'instructor';
        
        if (window.AppState.role === 'instructor') {
            responder = 'Aman Deep';
            role = 'student';
            responseMsg = "Thanks, Doctor. Understood perfectly.";
        } else {
            if (msgText.toLowerCase().includes('tree') || msgText.toLowerCase().includes('bst')) {
                responseMsg = "Yes Siddharth, BST traversal time complexity is O(N) since we visit every node exactly once.";
            } else if (msgText.toLowerCase().includes('whiteboard') || msgText.toLowerCase().includes('draw')) {
                responseMsg = "I can see the drawing now, thanks.";
            } else {
                responseMsg = "Excellent point. Let's make sure we analyze the space complexity too.";
            }
        }
        
        window.AppState.classroom.chatHistory.push({
            id: window.AppState.classroom.chatHistory.length + 1,
            sender: responder,
            role: role,
            text: responseMsg,
            time: timeStr
        });
        renderChatHistory();
    }, 1500);
}

function toggleMic() {
    const btn = document.getElementById('btn-class-mute');
    const me = window.AppState.classroom.students.find(s => s.name.includes('Siddharth'));
    
    if (me.mic === 'mute') {
        me.mic = 'active';
        btn.textContent = 'Mute Mic';
        btn.classList.add('active');
        btn.style.borderColor = 'var(--success)';
        btn.style.color = 'var(--success)';
    } else {
        me.mic = 'mute';
        btn.textContent = 'Unmute Mic';
        btn.classList.remove('active');
        btn.style.borderColor = '';
        btn.style.color = '';
    }
    
    // Re-render views
    window.navigateTo('classroom');
}

function raiseHand() {
    const btn = document.getElementById('btn-class-hand');
    const me = window.AppState.classroom.students.find(s => s.name.includes('Siddharth'));
    
    me.handRaised = !me.handRaised;
    
    if (me.handRaised) {
        btn.textContent = 'Lower Hand';
        btn.classList.add('active');
        btn.style.background = 'rgba(245, 158, 11, 0.15)';
        
        // Push notice message to chat
        const date = new Date();
        const timeStr = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
        
        window.AppState.classroom.chatHistory.push({
            id: window.AppState.classroom.chatHistory.length + 1,
            sender: 'System Broadcast',
            role: 'system',
            text: '✋ Siddharth raised their hand.',
            time: timeStr
        });
        renderChatHistory();
    } else {
        btn.textContent = 'Raise Hand';
        btn.classList.remove('active');
        btn.style.background = '';
    }
    
    window.navigateTo('classroom');
}

// -------------------------------------------------------------
// Interactive Whiteboard Drawing Logic
// -------------------------------------------------------------
function setupWhiteboard() {
    const canvas = document.getElementById('classroom-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Correct for sharp rendering on retina/high-dpi screens
    resizeCanvas(canvas);
    
    // Re-add event listeners
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    
    // Touch support
    canvas.addEventListener('touchstart', (e) => {
        const touch = e.touches[0];
        const mouseEvent = new MouseEvent('mousedown', {
            clientX: touch.clientX,
            clientY: touch.clientY
        });
        canvas.dispatchEvent(mouseEvent);
    });
    canvas.addEventListener('touchmove', (e) => {
        const touch = e.touches[0];
        const mouseEvent = new MouseEvent('mousemove', {
            clientX: touch.clientX,
            clientY: touch.clientY
        });
        canvas.dispatchEvent(mouseEvent);
    });
    canvas.addEventListener('touchend', () => {
        const mouseEvent = new MouseEvent('mouseup', {});
        canvas.dispatchEvent(mouseEvent);
    });

    // Tool selectors
    document.querySelectorAll('.color-dot').forEach(dot => {
        dot.addEventListener('click', (e) => {
            document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
            e.target.classList.add('active');
            drawColor = e.target.getAttribute('data-color');
            
            // Switch back to drawing tool if using eraser
            document.getElementById('wb-tool-draw').classList.add('active');
            document.getElementById('wb-tool-eraser').classList.remove('active');
        });
    });

    document.getElementById('wb-tool-draw').addEventListener('click', (e) => {
        document.getElementById('wb-tool-draw').classList.add('active');
        document.getElementById('wb-tool-eraser').classList.remove('active');
        const activeColorDot = document.querySelector('.color-dot.active');
        drawColor = activeColorDot ? activeColorDot.getAttribute('data-color') : '#6366f1';
    });

    document.getElementById('wb-tool-eraser').addEventListener('click', (e) => {
        document.getElementById('wb-tool-eraser').classList.add('active');
        document.getElementById('wb-tool-draw').classList.remove('active');
        drawColor = '#121214'; // Matches canvas background color
    });

    document.getElementById('wb-tool-clear').addEventListener('click', () => {
        ctx.fillStyle = '#121214';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        window.AppState.classroom.whiteboardPaths = [];
    });
    
    // Draw initial paths
    redrawWhiteboard();
}

function resizeCanvas(canvas) {
    // Width and height based on style container, with safe fallback defaults
    canvas.width = canvas.parentElement.clientWidth || 800;
    canvas.height = canvas.parentElement.clientHeight || 500;
}

function startDrawing(e) {
    const canvas = document.getElementById('classroom-canvas');
    isDrawing = true;
    
    const rect = canvas.getBoundingClientRect();
    lastX = e.clientX - rect.left;
    lastY = e.clientY - rect.top;
}

function draw(e) {
    if (!isDrawing) return;
    const canvas = document.getElementById('classroom-canvas');
    const ctx = canvas.getContext('2d');
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    ctx.strokeStyle = drawColor;
    ctx.lineWidth = drawColor === '#121214' ? 24 : drawSize; // Thicker line for eraser
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(x, y);
    ctx.stroke();
    
    // Store coordinate lines in database state
    window.AppState.classroom.whiteboardPaths.push({
        x1: lastX,
        y1: lastY,
        x2: x,
        y2: y,
        color: drawColor,
        size: ctx.lineWidth
    });
    
    lastX = x;
    lastY = y;
}

function stopDrawing() {
    isDrawing = false;
}

function redrawWhiteboard() {
    const canvas = document.getElementById('classroom-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    ctx.fillStyle = '#121214';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    window.AppState.classroom.whiteboardPaths.forEach(line => {
        ctx.strokeStyle = line.color;
        ctx.lineWidth = line.size;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        ctx.beginPath();
        ctx.moveTo(line.x1, line.y1);
        ctx.lineTo(line.x2, line.y2);
        ctx.stroke();
    });
}
