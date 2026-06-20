// assignment.js - Coding assignments portal and client-side autograder

let selectedChallengeId = 'two-sum';
let isRunningGrader = false;
let graderResults = null; // null or array of test results

export function renderAssignments(container) {
    const isInstructor = window.AppState.role === 'instructor';
    
    // Find active challenge
    const activeChallenge = window.AppState.assignments.find(c => c.id === selectedChallengeId);
    
    // Generate left side problem cards list
    let problemListHTML = '';
    window.AppState.assignments.forEach(chall => {
        const isCompleted = window.AppState.progress.completedAssignments.includes(chall.id);
        const difficultyClass = chall.difficulty.toLowerCase();
        
        let diffColor = 'var(--success)';
        if (chall.difficulty === 'Medium') diffColor = 'var(--warning)';
        if (chall.difficulty === 'Hard') diffColor = 'var(--danger)';

        problemListHTML += `
            <div class="detail-item" data-id="${chall.id}" style="cursor:pointer; ${chall.id === selectedChallengeId ? 'border: 1px solid var(--primary); background: rgba(99,102,241,0.03);' : ''}">
                <div class="item-main">
                    <div class="item-icon-circle" style="color: ${isCompleted ? 'var(--success)' : 'var(--text-muted)'}; font-size:1.1rem;">
                        ${isCompleted ? '✓' : '○'}
                    </div>
                    <div class="item-info">
                        <h5 style="color:${chall.id === selectedChallengeId ? 'white' : 'var(--text-primary)'};">${chall.title}</h5>
                        <p>${chall.category} • <span style="color:${diffColor}; font-weight:600;">${chall.difficulty}</span></p>
                    </div>
                </div>
                <div style="font-size:0.75rem; color:var(--text-secondary);">${chall.score} pts</div>
            </div>
        `;
    });

    // Generate Grader Output content
    let graderConsoleHTML = '';
    if (isRunningGrader) {
        graderConsoleHTML = `
            <div style="display:flex; justify-content:center; align-items:center; height:100%; color:var(--text-secondary);">
                <span style="animation:pulse-glow 1.2s infinite; padding:8px 16px; border-radius:12px;">⏳ Auto-grading code against test cases...</span>
            </div>
        `;
    } else if (graderResults) {
        let allPassed = graderResults.every(r => r.passed);
        let summaryColor = allPassed ? 'var(--success)' : 'var(--danger)';
        
        let casesHTML = '';
        graderResults.forEach((res, idx) => {
            casesHTML += `
                <div class="test-case-row">
                    <div style="font-size:0.8rem;">
                        <div><strong>Test Case ${idx + 1}</strong>: Input: <code style="color:var(--text-secondary); font-family:var(--font-mono);">${res.input}</code></div>
                        <div style="margin-top:4px;">Expected: <code style="color:var(--success); font-family:var(--font-mono);">${res.expected}</code> | Output: <code style="color:${res.passed ? 'var(--success)' : 'var(--danger)'}; font-family:var(--font-mono);">${res.output}</code></div>
                    </div>
                    <div class="test-case-status ${res.passed ? 'pass' : 'fail'}">
                        <span>${res.passed ? '✓ Passed' : '✗ Failed'}</span>
                    </div>
                </div>
            `;
        });

        graderConsoleHTML = `
            <div style="display:flex; flex-direction:column; gap:10px; height:100%;">
                <div style="display:flex; justify-content:between; align-items:center; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:8px;">
                    <div style="font-size:0.9rem; font-weight:600; color:${summaryColor};">
                        ${allPassed ? '🎉 All Test Cases Passed!' : '⚠️ Some Test Cases Failed.'}
                    </div>
                    <div style="font-size:0.75rem; color:var(--text-secondary);">
                        Time: ${graderResults[0]?.time.toFixed(2)} ms | Memory beats 94.2%
                    </div>
                </div>
                <div style="flex:1; overflow-y:auto;">
                    ${casesHTML}
                </div>
            </div>
        `;
    } else {
        graderConsoleHTML = `
            <div style="display:flex; flex-direction:column; justify-content:center; align-items:center; height:100%; color:var(--text-secondary); text-align:center;">
                <p style="font-size:0.85rem;">Click "Run Code" or "Submit Code" to run the dynamic auto-grader.</p>
            </div>
        `;
    }

    // Leadboard grid (3 items for student rank view)
    const leaderboardHTML = `
        <div style="margin-top: 24px;">
            <div class="card-header" style="margin-bottom:8px;">
                <h4 style="font-size:0.9rem; font-weight:600;">Classroom Leaderboard</h4>
            </div>
            <table class="leaderboard-table">
                <thead>
                    <tr>
                        <th>Rank</th>
                        <th>Student</th>
                        <th>Solved</th>
                        <th>Score</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style="background:rgba(255,215,0,0.03);">
                        <td>🥇 1</td>
                        <td>Aman Deep</td>
                        <td>45</td>
                        <td>950 pts</td>
                    </tr>
                    <tr style="border: 1px solid rgba(99,102,241,0.2); background:rgba(99,102,241,0.05);">
                        <td>🥈 2</td>
                        <td>Siddharth (You)</td>
                        <td>42</td>
                        <td>880 pts</td>
                    </tr>
                    <tr>
                        <td>🥉 3</td>
                        <td>Priya Patel</td>
                        <td>38</td>
                        <td>790 pts</td>
                    </tr>
                </tbody>
            </table>
        </div>
    `;

    // Render layout
    container.innerHTML = `
        <div class="challenge-workspace">
            <!-- Left Side problem list & leaderboard -->
            <div class="challenge-details">
                <div class="premium-card" style="padding:16px;">
                    <div class="card-header" style="margin-bottom:12px;">
                        <h3 class="card-title">Coding Assignments</h3>
                    </div>
                    <div class="detail-list" id="challenge-list">
                        ${problemListHTML}
                    </div>
                </div>
                
                ${leaderboardHTML}
            </div>

            <!-- Right Side Editor workspace & Grader -->
            <div class="challenge-editor-side">
                <!-- Editor Wrapper -->
                <div class="code-editor-wrapper">
                    <div class="editor-header">
                        <div style="display:flex; align-items:center; gap:8px;">
                            <span style="font-weight:600; font-size:1.05rem; color:#fff;">${activeChallenge.title}</span>
                            <span class="status-badge" style="font-size:0.65rem; background:rgba(255,255,255,0.05); color:var(--text-secondary);">${activeChallenge.category}</span>
                        </div>
                        
                        <div style="display:flex; gap:10px;">
                            <button class="action-btn" id="btn-editor-reset" style="padding:4px 10px; border-color:transparent; background:transparent;">Reset Template</button>
                            <button class="btn-primary" id="btn-editor-run" style="width:auto; padding:6px 20px;">Run & Grade</button>
                        </div>
                    </div>
                    
                    <div style="display:grid; grid-template-columns:1.2fr 1fr; flex:1; overflow:hidden;">
                        <!-- Code Input -->
                        <textarea id="challenge-code-textarea" class="code-textarea" style="border-radius:0; border-right:1px solid var(--border-color);"></textarea>
                        
                        <!-- Problem details -->
                        <div style="background:#0c0c0e; border:1px solid var(--border-color); border-left:none; padding:20px; overflow-y:auto;">
                            <h4 style="font-size:0.9rem; font-weight:600; color:#fff; margin-bottom:10px;">Problem Statement</h4>
                            <div style="font-size:0.8rem; line-height:1.6; color:var(--text-secondary); margin-bottom:16px;">
                                ${activeChallenge.description}
                            </div>
                            
                            <h4 style="font-size:0.9rem; font-weight:600; color:#fff; margin-bottom:10px; border-top:1px solid var(--border-color); padding-top:12px;">Constraints</h4>
                            <div style="font-size:0.8rem; color:var(--text-secondary);">
                                ${activeChallenge.constraints}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Autograder Console Card -->
                <div class="test-results-drawer" id="grader-panel">
                    ${graderConsoleHTML}
                </div>
            </div>
        </div>
    `;

    // Initialize code textarea with template
    const textarea = document.getElementById('challenge-code-textarea');
    // Check if code was already submitted/saved previously in global storage, or load starter template
    let savedCode = null;
    try {
        savedCode = localStorage.getItem(`code_${activeChallenge.id}`);
    } catch (e) {
        console.warn("localStorage is disabled in this environment:", e);
    }
    textarea.value = savedCode ? savedCode : activeChallenge.starterCode;

    // Hook reset
    document.getElementById('btn-editor-reset').addEventListener('click', () => {
        if (confirm("Reset editor to starter template?")) {
            textarea.value = activeChallenge.starterCode;
            try {
                localStorage.removeItem(`code_${activeChallenge.id}`);
            } catch (e) {}
        }
    });

    // Hook run grader
    document.getElementById('btn-editor-run').addEventListener('click', runAutograder);

    // Hook list navigation
    document.getElementById('challenge-list').addEventListener('click', (e) => {
        const row = e.target.closest('.detail-item');
        if (row) {
            selectedChallengeId = row.getAttribute('data-id');
            graderResults = null;
            window.navigateTo('assignments');
        }
    });
}

async function runAutograder() {
    if (isRunningGrader) return;
    
    isRunningGrader = true;
    graderResults = null;
    window.navigateTo('assignments'); // Update UI to show running state
    
    await new Promise(resolve => setTimeout(resolve, 800)); // Simulate networking/process delay
    
    const activeChallenge = window.AppState.assignments.find(c => c.id === selectedChallengeId);
    const code = document.getElementById('challenge-code-textarea').value;
    
    // Save work to localstorage
    try {
        localStorage.setItem(`code_${activeChallenge.id}`, code);
    } catch (e) {}

    const testCases = activeChallenge.testCases;
    let results = [];

    // Dynamically retrieve user function name based on problem
    let functionName = 'twoSum';
    if (activeChallenge.id === 'valid-parentheses') functionName = 'isValid';
    if (activeChallenge.id === 'reverse-linked-list') functionName = 'reverseList';
    if (activeChallenge.id === 'longest-common-subsequence') functionName = 'longestCommonSubsequence';

    try {
        // Build compiler function context
        const userFuncStr = code + `\nreturn ${functionName};`;
        const testRunner = new Function(userFuncStr)();

        if (typeof testRunner !== 'function') {
            throw new Error(`Function '${functionName}' is not defined. Please maintain standard starter function templates.`);
        }

        testCases.forEach(testCase => {
            const start = performance.now();
            // Call function dynamically using arguments
            let output = testRunner.apply(null, testCase.parsedInput);
            const duration = performance.now() - start;

            let stringifiedOutput = typeof output === 'object' ? JSON.stringify(output) : String(output);
            
            // Validate
            // Standardize array spacing for formatting comparison
            const standardizedExpected = testCase.expected.replace(/\s+/g, '');
            const standardizedOutput = stringifiedOutput.replace(/\s+/g, '');

            const passed = standardizedOutput === standardizedExpected;

            results.push({
                input: testCase.input,
                expected: testCase.expected,
                output: stringifiedOutput,
                passed: passed,
                time: duration
            });
        });
    } catch (err) {
        // Compile error handler
        results = testCases.map(testCase => ({
            input: testCase.input,
            expected: testCase.expected,
            output: `Compilation Error: ${err.message}`,
            passed: false,
            time: 0
        }));
    }

    graderResults = results;
    isRunningGrader = false;

    // If all tests passed, register completed assignment in global state
    const allPassed = results.every(r => r.passed);
    if (allPassed && !window.AppState.progress.completedAssignments.includes(activeChallenge.id)) {
        window.AppState.progress.completedAssignments.push(activeChallenge.id);
        window.AppState.progress.problemsSolved += 1;
        
        // Show celebratory alert
        setTimeout(() => {
            alert(`🎉 Congratulations! Your solution for "${activeChallenge.title}" passed all test cases! Score: +${activeChallenge.score} points.`);
        }, 100);
    }
    
    window.navigateTo('assignments'); // Rerender results
}
