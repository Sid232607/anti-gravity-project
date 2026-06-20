// analytics.js - View controller for Student & Instructor analytics reports

export function renderAnalytics(container) {
    const isStudent = window.AppState.role === 'student';

    // 1. Core Summary Metrics HTML
    let summaryHTML = '';
    if (isStudent) {
        summaryHTML = `
            <div class="premium-card metric-card">
                <div class="metric-info">
                    <h4>Global Ranking</h4>
                    <div class="value">#2 / 148</div>
                </div>
                <div class="metric-icon-box purple">🥇</div>
            </div>
            <div class="premium-card metric-card">
                <div class="metric-info">
                    <h4>Average Complexity</h4>
                    <div class="value">O(N log N)</div>
                </div>
                <div class="metric-icon-box blue">⚡</div>
            </div>
            <div class="premium-card metric-card">
                <div class="metric-info">
                    <h4>Code Acceptance Rate</h4>
                    <div class="value">92.6%</div>
                </div>
                <div class="metric-icon-box emerald">📈</div>
            </div>
            <div class="premium-card metric-card">
                <div class="metric-info">
                    <h4>Concept Mastery</h4>
                    <div class="value">A+</div>
                </div>
                <div class="metric-icon-box amber">🎓</div>
            </div>
        `;
    } else {
        summaryHTML = `
            <div class="premium-card metric-card">
                <div class="metric-info">
                    <h4>Class Average Score</h4>
                    <div class="value">84.2%</div>
                </div>
                <div class="metric-icon-box purple">📊</div>
            </div>
            <div class="premium-card metric-card">
                <div class="metric-info">
                    <h4>Active Rate</h4>
                    <div class="value">91.8%</div>
                </div>
                <div class="metric-icon-box blue">🔥</div>
            </div>
            <div class="premium-card metric-card">
                <div class="metric-info">
                    <h4>Completed Homework</h4>
                    <div class="value">88.5%</div>
                </div>
                <div class="metric-icon-box emerald">✓</div>
            </div>
            <div class="premium-card metric-card">
                <div class="metric-info">
                    <h4>Need Mentoring</h4>
                    <div class="value">4 Students</div>
                </div>
                <div class="metric-icon-box amber">⚠️</div>
            </div>
        `;
    }

    // 2. Render Charts Grid
    container.innerHTML = `
        <!-- Metrics Panel -->
        <div class="grid-cols-4" id="analytics-metrics">
            ${summaryHTML}
        </div>

        <div class="grid-cols-3">
            <!-- Line Chart: Submission Accuracy -->
            <div class="premium-card">
                <div class="card-header">
                    <h3 class="card-title">Submission Accuracy Trends</h3>
                    <span style="font-size:0.75rem; color:var(--text-secondary);">Last 6 weeks</span>
                </div>
                <div class="chart-container">
                    <svg viewBox="0 0 400 240" class="chart-svg">
                        <defs>
                            <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stop-color="var(--primary)"></stop>
                                <stop offset="100%" stop-color="var(--secondary)"></stop>
                            </linearGradient>
                        </defs>
                        <!-- Grid lines -->
                        <line x1="40" y1="40" x2="380" y2="40" class="chart-grid-line"></line>
                        <line x1="40" y1="100" x2="380" y2="100" class="chart-grid-line"></line>
                        <line x1="40" y1="160" x2="380" y2="160" class="chart-grid-line"></line>
                        <line x1="40" y1="220" x2="380" y2="220" class="chart-grid-line" style="stroke: rgba(255,255,255,0.15);"></line>
                        
                        <!-- Axis Labels -->
                        <text x="30" y="44" fill="var(--text-secondary)" font-size="9" text-anchor="end">100%</text>
                        <text x="30" y="104" fill="var(--text-secondary)" font-size="9" text-anchor="end">80%</text>
                        <text x="30" y="164" fill="var(--text-secondary)" font-size="9" text-anchor="end">60%</text>
                        
                        <text x="50" y="235" fill="var(--text-secondary)" font-size="9" text-anchor="middle">W1</text>
                        <text x="110" y="235" fill="var(--text-secondary)" font-size="9" text-anchor="middle">W2</text>
                        <text x="170" y="235" fill="var(--text-secondary)" font-size="9" text-anchor="middle">W3</text>
                        <text x="230" y="235" fill="var(--text-secondary)" font-size="9" text-anchor="middle">W4</text>
                        <text x="290" y="235" fill="var(--text-secondary)" font-size="9" text-anchor="middle">W5</text>
                        <text x="350" y="235" fill="var(--text-secondary)" font-size="9" text-anchor="middle">W6</text>
                        
                        <!-- Curve Line Path (points mapping: x = 50 + idx * 60, y = 220 - accuracyValue) -->
                        <path d="M 50 160 Q 110 130, 170 120 T 230 100 T 290 55 T 350 46" class="chart-line"></path>
                        
                        <!-- Glow Dots -->
                        <circle cx="50" cy="160" r="5" fill="var(--primary)"></circle>
                        <circle cx="110" cy="130" r="5" fill="var(--primary)"></circle>
                        <circle cx="170" cy="120" r="5" fill="var(--primary)"></circle>
                        <circle cx="230" cy="100" r="5" fill="var(--primary)"></circle>
                        <circle cx="290" cy="55" r="5" fill="var(--secondary)"></circle>
                        <circle cx="350" cy="46" r="5" fill="var(--secondary)"></circle>
                    </svg>
                </div>
            </div>

            <!-- Bar Chart: Topic Mock Scores -->
            <div class="premium-card">
                <div class="card-header">
                    <h3 class="card-title">Mock Interview Scores</h3>
                    <span style="font-size:0.75rem; color:var(--text-secondary);">Topic-wise performance</span>
                </div>
                <div class="chart-container">
                    <svg viewBox="0 0 400 240" class="chart-svg">
                        <!-- Horizontal Grid Lines -->
                        <line x1="40" y1="40" x2="380" y2="40" class="chart-grid-line"></line>
                        <line x1="40" y1="100" x2="380" y2="100" class="chart-grid-line"></line>
                        <line x1="40" y1="160" x2="380" y2="160" class="chart-grid-line"></line>
                        <line x1="40" y1="220" x2="380" y2="220" class="chart-grid-line" style="stroke: rgba(255,255,255,0.15);"></line>
                        
                        <text x="30" y="44" fill="var(--text-secondary)" font-size="9" text-anchor="end">100</text>
                        <text x="30" y="104" fill="var(--text-secondary)" font-size="9" text-anchor="end">60</text>
                        <text x="30" y="164" fill="var(--text-secondary)" font-size="9" text-anchor="end">30</text>
                        
                        <!-- Columns tags -->
                        <text x="75" y="235" fill="var(--text-secondary)" font-size="8" text-anchor="middle">Arrays</text>
                        <text x="145" y="235" fill="var(--text-secondary)" font-size="8" text-anchor="middle">LL</text>
                        <text x="215" y="235" fill="var(--text-secondary)" font-size="8" text-anchor="middle">Stacks</text>
                        <text x="285" y="235" fill="var(--text-secondary)" font-size="8" text-anchor="middle">Trees</text>
                        <text x="355" y="235" fill="var(--text-secondary)" font-size="8" text-anchor="middle">Graphs</text>
                        
                        <!-- Bars (width: 36, x = 75/145/215/285/355 - 18) -->
                        <rect x="57" y="58" width="36" height="162" class="chart-bar" style="--primary: #6366f1;"></rect>
                        <rect x="127" y="112" width="36" height="108" class="chart-bar" style="--primary: #8b5cf6;"></rect>
                        <rect x="197" y="85" width="36" height="135" class="chart-bar" style="--primary: #6366f1;"></rect>
                        <rect x="267" y="70" width="36" height="150" class="chart-bar" style="--primary: #10b981;"></rect>
                        <rect x="337" y="130" width="36" height="90" class="chart-bar" style="--primary: #f59e0b;"></rect>
                    </svg>
                </div>
            </div>

            <!-- Radar Web Chart: Syllabus Strengths -->
            <div class="premium-card">
                <div class="card-header">
                    <h3 class="card-title">Algorithmic Skill Spidertree</h3>
                    <span style="font-size:0.75rem; color:var(--text-secondary);">Mastery breakdown</span>
                </div>
                <div class="chart-container">
                    <svg viewBox="0 0 300 240" class="chart-svg" style="overflow: visible;">
                        <!-- Radar grid hexagons -->
                        <!-- Center = (150, 120) -->
                        <!-- Radius 90, 60, 30 -->
                        
                        <!-- Web guidelines (6 axis spokes) -->
                        <line x1="150" y1="120" x2="150" y2="30" class="chart-grid-line" style="stroke:rgba(255,255,255,0.1);"></line>
                        <line x1="150" y1="120" x2="228" y2="165" class="chart-grid-line" style="stroke:rgba(255,255,255,0.1);"></line>
                        <line x1="150" y1="120" x2="72" y2="165" class="chart-grid-line" style="stroke:rgba(255,255,255,0.1);"></line>
                        <line x1="150" y1="120" x2="228" y2="75" class="chart-grid-line" style="stroke:rgba(255,255,255,0.1);"></line>
                        <line x1="150" y1="120" x2="72" y2="75" class="chart-grid-line" style="stroke:rgba(255,255,255,0.1);"></line>
                        <line x1="150" y1="120" x2="150" y2="210" class="chart-grid-line" style="stroke:rgba(255,255,255,0.1);"></line>
                        
                        <!-- Hexagon concentric shapes -->
                        <!-- Outer: radius 90 -->
                        <polygon points="150,30 228,75 228,165 150,210 72,165 72,75" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"></polygon>
                        <!-- Mid: radius 60 -->
                        <polygon points="150,60 202,90 202,150 150,180 98,150 98,90" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"></polygon>
                        <!-- Inner: radius 30 -->
                        <polygon points="150,90 176,105 176,135 150,150 124,135 124,105" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"></polygon>
                        
                        <!-- Axis Labels -->
                        <text x="150" y="24" fill="var(--text-secondary)" font-size="8" text-anchor="middle">Greedy (95%)</text>
                        <text x="236" y="74" fill="var(--text-secondary)" font-size="8" text-anchor="start">Sorting (80%)</text>
                        <text x="236" y="174" fill="var(--text-secondary)" font-size="8" text-anchor="start">Trees (85%)</text>
                        <text x="150" y="222" fill="var(--text-secondary)" font-size="8" text-anchor="middle">Graphs (65%)</text>
                        <text x="64" y="174" fill="var(--text-secondary)" font-size="8" text-anchor="end">DP (50%)</text>
                        <text x="64" y="74" fill="var(--text-secondary)" font-size="8" text-anchor="end">Recursion (90%)</text>
                        
                        <!-- Score Polygon -->
                        <!-- Greedy = 95% (dist 85.5) -> (150, 34.5) -->
                        <!-- Sorting = 80% (dist 72) -> (212.3, 84) -->
                        <!-- Trees = 85% (dist 76.5) -> (216.2, 158.2) -->
                        <!-- Graphs = 65% (dist 58.5) -> (150, 178.5) -->
                        <!-- DP = 50% (dist 45) -> (111, 142.5) -->
                        <!-- Recursion = 90% (dist 81) -> (79.8, 79.5) -->
                        <polygon points="150,34.5 212.3,84 216.2,158.2 150,178.5 111,142.5 79.8,79.5" fill="rgba(139,92,246,0.25)" stroke="var(--secondary)" stroke-width="2" filter="drop-shadow(0 0 6px var(--secondary))"></polygon>
                    </svg>
                </div>
            </div>
        </div>

        <!-- Lower report grid -->
        <div class="grid-2-1">
            <!-- Left Side analytics details -->
            <div class="premium-card">
                <div class="card-header">
                    <h3 class="card-title">Topic-wise Efficiency Metrics</h3>
                </div>
                <div class="detail-list">
                    <div class="detail-item">
                        <div class="item-main">
                            <div class="item-icon-circle" style="color:var(--success)">✓</div>
                            <div class="item-info">
                                <h5>Sorting & Array Manipulations</h5>
                                <p>Average submission runtime beats 98.4% of other students.</p>
                            </div>
                        </div>
                        <span class="status-badge" style="background:rgba(16,185,129,0.15); color:var(--success)">Excellent</span>
                    </div>
                    <div class="detail-item">
                        <div class="item-main">
                            <div class="item-icon-circle" style="color:var(--success)">✓</div>
                            <div class="item-info">
                                <h5>Recursion & Stack Operations</h5>
                                <p>Excellent recursive stack allocation optimization, minimal frame usage.</p>
                            </div>
                        </div>
                        <span class="status-badge" style="background:rgba(16,185,129,0.15); color:var(--success)">Excellent</span>
                    </div>
                    <div class="detail-item">
                        <div class="item-main">
                            <div class="item-icon-circle" style="color:var(--warning)">⚠️</div>
                            <div class="item-info">
                                <h5>Dynamic Programming Subproblem Caching</h5>
                                <p>Memory usage is slightly high due to matrix pre-allocations in LCS.</p>
                            </div>
                        </div>
                        <span class="status-badge" style="background:rgba(245,158,11,0.15); color:var(--warning)">Reviewing</span>
                    </div>
                </div>
            </div>

            <!-- Right side cohort insight card -->
            <div class="premium-card" style="display:flex; flex-direction:column; justify-content:space-between; background: linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.03)); border-color: rgba(99,102,241,0.25);">
                <div>
                    <h4 style="font-size:1.05rem; font-weight:600; color:white; margin-bottom:12px;">Weekly Cohort Insights</h4>
                    <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.6;">
                        Your performance is in the **Top 5%** of the active student cohort. You are excelling in time complexity analysis (O(log N) operations).
                    </p>
                    <p style="font-size:0.85rem; color:var(--text-secondary); line-height:1.6; margin-top:12px;">
                        <strong>Instructor Tip</strong>: To improve DP scores, practice reducing the space complexity from <code>O(M*N)</code> to <code>O(N)</code> using space-optimized tabulation rows.
                    </p>
                </div>
                
                <div style="border-top: 1px solid rgba(255,255,255,0.05); padding-top:16px; margin-top:20px; display:flex; justify-content:space-between; align-items:center;">
                    <div style="font-size:0.75rem; color:var(--text-secondary);">
                        Last compiled: Today, 6:00 PM
                    </div>
                    <button class="action-btn" onclick="navigateTo('assignments')">Solve DP Problems</button>
                </div>
            </div>
        </div>
    `;
}
