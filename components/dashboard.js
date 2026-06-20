// dashboard.js - View controller for the homepage dashboard

export function renderDashboard(container) {
    const isStudent = window.AppState.role === 'student';
    
    // 1. Generate Header Metric Cards
    let metricsHTML = '';
    if (isStudent) {
        metricsHTML = `
            <div class="premium-card metric-card">
                <div class="metric-info">
                    <h4>Problems Solved</h4>
                    <div class="value">${window.AppState.progress.problemsSolved}</div>
                </div>
                <div class="metric-icon-box blue">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                </div>
            </div>
            <div class="premium-card metric-card">
                <div class="metric-info">
                    <h4>Coding Streak</h4>
                    <div class="value">${window.AppState.progress.codingStreak} Days</div>
                </div>
                <div class="metric-icon-box purple">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path></svg>
                </div>
            </div>
            <div class="premium-card metric-card">
                <div class="metric-info">
                    <h4>Attendance</h4>
                    <div class="value">${window.AppState.progress.attendanceRate}%</div>
                </div>
                <div class="metric-icon-box emerald">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                </div>
            </div>
            <div class="premium-card metric-card">
                <div class="metric-info">
                    <h4>Next Live Class</h4>
                    <div class="value" style="font-size: 1.1rem; line-height: 2.2rem;">Today 7:30 PM</div>
                </div>
                <div class="metric-icon-box amber">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="18" y2="10"></line></svg>
                </div>
            </div>
        `;
    } else {
        metricsHTML = `
            <div class="premium-card metric-card">
                <div class="metric-info">
                    <h4>Enrolled Students</h4>
                    <div class="value">148 Active</div>
                </div>
                <div class="metric-icon-box blue">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                </div>
            </div>
            <div class="premium-card metric-card">
                <div class="metric-info">
                    <h4>Assignment Average</h4>
                    <div class="value">84.2%</div>
                </div>
                <div class="metric-icon-box purple">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4l3 3"></path></svg>
                </div>
            </div>
            <div class="premium-card metric-card">
                <div class="metric-info">
                    <h4>Class Status</h4>
                    <div class="value status-badge live" style="margin-top:8px; display:inline-flex;">🔴 LIVE NOW</div>
                </div>
                <div class="metric-icon-box emerald">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.6 11.6a10 10 0 1 0-7.2 0M12 14v8M9 22h6"></path><circle cx="12" cy="8" r="3"></circle></svg>
                </div>
            </div>
            <div class="premium-card metric-card">
                <div class="metric-info">
                    <h4>Lectures Slated</h4>
                    <div class="value">5 This Week</div>
                </div>
                <div class="metric-icon-box amber">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="18" y2="10"></line></svg>
                </div>
            </div>
        `;
    }

    // 2. Generate activity heatmap cells
    let heatmapCells = '';
    const date = new Date();
    // Render 168 cells (approx 24 columns * 7 rows representing commits/practice points)
    for (let i = 0; i < 168; i++) {
        let level = 0;
        // Generate random activity distribution for aesthetic consistency
        const rand = Math.random();
        if (rand > 0.85) level = 4;
        else if (rand > 0.7) level = 3;
        else if (rand > 0.5) level = 2;
        else if (rand > 0.3) level = 1;
        
        heatmapCells += `<div class="heatmap-cell level-${level}" title="Day ${i}: ${level * 2} submissions"></div>`;
    }

    // 3. Generate Feed list
    let feedItems = '';
    if (isStudent) {
        feedItems = `
            <div class="detail-item">
                <div class="item-main">
                    <div class="item-icon-circle" style="color: var(--success)">✓</div>
                    <div class="item-info">
                        <h5>Assignment Submitted: Two Sum</h5>
                        <p>Score: 100% | 0 ms Execution Speed | Run time beats 99.4%</p>
                    </div>
                </div>
                <span class="status-badge" style="background: rgba(16,185,129,0.15); color: var(--success)">Accepted</span>
            </div>
            <div class="detail-item">
                <div class="item-main">
                    <div class="item-icon-circle" style="color: var(--primary)">ⓘ</div>
                    <div class="item-info">
                        <h5>New Study Resource Uploaded</h5>
                        <p>Slides and notes on Binary Trees by Dr. Vivek Sharma</p>
                    </div>
                </div>
                <button class="action-btn" onclick="navigateTo('curriculum')">View</button>
            </div>
            <div class="detail-item">
                <div class="item-main">
                    <div class="item-icon-circle" style="color: var(--warning)">⚠️</div>
                    <div class="item-info">
                        <h5>Upcoming Deadline</h5>
                        <p>Assignment: Valid Parentheses is due tomorrow at 11:59 PM</p>
                    </div>
                </div>
                <button class="action-btn" onclick="navigateTo('assignments')">Solve</button>
            </div>
        `;
    } else {
        feedItems = `
            <div class="detail-item">
                <div class="item-main">
                    <div class="item-icon-circle" style="color: var(--warning)">⏳</div>
                    <div class="item-info">
                        <h5>Submission Review: Priya Patel</h5>
                        <p>Longest Common Subsequence (Hard) | Code needs manual grade verification</p>
                    </div>
                </div>
                <button class="action-btn" onclick="navigateTo('assignments')">Grade</button>
            </div>
            <div class="detail-item">
                <div class="item-main">
                    <div class="item-icon-circle" style="color: var(--danger)">🔴</div>
                    <div class="item-info">
                        <h5>Classroom Help Required</h5>
                        <p>Student Rahul Sen raised hand on whiteboard compilation issues</p>
                    </div>
                </div>
                <button class="action-btn" onclick="navigateTo('classroom')">Assist</button>
            </div>
            <div class="detail-item">
                <div class="item-main">
                    <div class="item-icon-circle" style="color: var(--primary)">ⓘ</div>
                    <div class="item-info">
                        <h5>Platform Stats Compiled</h5>
                        <p>Weekly engagement up 14%. Stacks & Queues module completed by 85% of cohort.</p>
                    </div>
                </div>
                <button class="action-btn" onclick="navigateTo('analytics')">View Report</button>
            </div>
        `;
    }

    // 4. Generate right side schedules
    const upcomingSchedules = `
        <div class="detail-item">
            <div class="item-main">
                <div class="item-icon-circle">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                </div>
                <div class="item-info">
                    <h5>Binary Search Tree Traversals</h5>
                    <p>Live Coding, Canvas whiteboard & DFS / BFS</p>
                </div>
            </div>
            <span class="status-badge live">🔴 LIVE</span>
        </div>
        <div class="detail-item" style="opacity: 0.7;">
            <div class="item-main">
                <div class="item-icon-circle">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>
                </div>
                <div class="item-info">
                    <h5>AVL Tree Balance & Rotation</h5>
                    <p>Tomorrow at 6:00 PM</p>
                </div>
            </div>
            <span class="status-badge upcoming">Upcoming</span>
        </div>
        <div class="detail-item" style="opacity: 0.7;">
            <div class="item-main">
                <div class="item-icon-circle">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                </div>
                <div class="item-info">
                    <h5>Dynamic Programming Basics</h5>
                    <p>June 22 at 7:30 PM</p>
                </div>
            </div>
            <span class="status-badge upcoming">Upcoming</span>
        </div>
    `;

    // Write full DOM structure
    container.innerHTML = `
        <!-- Metrics Grid -->
        <div class="grid-cols-4" id="dashboard-metrics">
            ${metricsHTML}
        </div>

        <!-- Dashboard Body Grid -->
        <div class="grid-2-1">
            <!-- Left Side Card -->
            <div class="premium-card">
                <div class="card-header">
                    <h3 class="card-title">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                        Coding Activity & Progress Heatmap
                    </h3>
                    <div style="font-size: 0.8rem; color: var(--text-secondary);">Practice history index (submissions)</div>
                </div>
                <div class="heatmap-container">
                    <div class="heatmap-grid">
                        ${heatmapCells}
                    </div>
                    <div class="heatmap-legend">
                        <span>Less</span>
                        <div class="legend-box" style="background-color: rgba(255, 255, 255, 0.03);"></div>
                        <div class="legend-box level-1"></div>
                        <div class="legend-box level-2"></div>
                        <div class="legend-box level-3"></div>
                        <div class="legend-box level-4"></div>
                        <div class="legend-box level-5"></div>
                        <span>More</span>
                    </div>
                </div>
                
                <div style="margin-top: 32px;">
                    <div class="card-header">
                        <h3 class="card-title">Activity Feed & Updates</h3>
                    </div>
                    <div class="detail-list">
                        ${feedItems}
                    </div>
                </div>
            </div>

            <!-- Right Side Card -->
            <div class="premium-card" style="display: flex; flex-direction: column; justify-content: space-between;">
                <div>
                    <div class="card-header">
                        <h3 class="card-title">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="18" y2="10"></line></svg>
                            Live Classes Schedule
                        </h3>
                    </div>
                    <div class="detail-list">
                        ${upcomingSchedules}
                    </div>
                </div>

                <div style="margin-top: 24px; background: rgba(99, 102, 241, 0.05); border: 1px solid rgba(99, 102, 241, 0.15); border-radius: var(--radius-md); padding: 16px; display: flex; flex-direction: column; gap: 12px;">
                    <h4 style="font-size: 0.95rem; font-weight:600; color: var(--primary); display: flex; align-items: center; gap: 6px;">
                        <span>🔥</span> Live Class is Active Now!
                    </h4>
                    <p style="font-size: 0.8rem; color: var(--text-secondary); line-height:1.4;">
                        Dr. Vivek Sharma has started the session on <strong>Binary Search Tree Traversals</strong>. Connect to interactive code-sync and canvas.
                    </p>
                    <button class="btn-primary" style="margin-top: 4px;" onclick="navigateTo('classroom')">
                        Join Interactive Classroom
                    </button>
                </div>
            </div>
        </div>
    `;
}
