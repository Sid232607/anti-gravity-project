// app.js - Central Router and State Manager

// Import view components
import { renderDashboard } from './components/dashboard.js';
import { renderVisualizer } from './components/visualizer.js';
import { renderClassroom } from './components/classroom.js';
import { renderCurriculum } from './components/curriculum.js';
import { renderAssignments } from './components/assignment.js';
import { renderAnalytics } from './components/analytics.js';

// Global Application Database State
window.AppState = {
    role: 'student', // 'student' or 'instructor'
    activeView: 'dashboard',
    
    // User profile information
    user: {
        studentName: 'Siddharth',
        instructorName: 'Dr. Vivek Sharma (DSA Lead)',
        studentAvatar: 'S',
        instructorAvatar: 'VS'
    },
    
    // User progress database
    progress: {
        completedLessons: ['intro-big-o', 'array-basics', 'two-pointer-technique'],
        completedAssignments: ['two-sum'],
        assignmentScores: { 'two-sum': 100 },
        codingStreak: 12,
        problemsSolved: 42,
        attendanceRate: 96,
        nextClassTime: 'Today at 7:30 PM'
    },
    
    // Virtual Classroom state
    classroom: {
        isLive: true,
        instructorActive: true,
        whiteboardPaths: [], // For redraws
        chatHistory: [
            { id: 1, sender: 'Aman Deep', role: 'student', text: 'Will we cover AVL Trees today?', time: '18:10' },
            { id: 2, sender: 'Dr. Vivek Sharma', role: 'instructor', text: 'Yes Aman, we will cover BST insertion and then discuss balance factors.', time: '18:11' },
            { id: 3, sender: 'Priya Patel', role: 'student', text: 'Great! BST has been tricky for me.', time: '18:12' }
        ],
        students: [
            { name: 'Siddharth (You)', mic: 'mute', handRaised: false, activeSpeaker: false },
            { name: 'Aman Deep', mic: 'active', handRaised: false, activeSpeaker: true },
            { name: 'Priya Patel', mic: 'mute', handRaised: true, activeSpeaker: false },
            { name: 'Rahul Sen', mic: 'mute', handRaised: false, activeSpeaker: false }
        ],
        sharedCode: `// Live Classroom Sandbox - Binary Search Tree Insert
class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

function insertNode(root, val) {
    if (!root) return new Node(val);
    
    if (val < root.value) {
        root.left = insertNode(root.left, val);
    } else {
        root.right = insertNode(root.right, val);
    }
    return root;
}`
    },

    // Curriculum structures
    curriculum: [
        {
            id: 'mod-1',
            title: 'Module 1: Big O & Core Data Structures',
            lessons: [
                { id: 'intro-big-o', title: 'Introduction to Time & Space Complexity Analysis', completed: true, duration: '45 mins' },
                { id: 'array-basics', title: 'Dynamic Arrays & Operations', completed: true, duration: '50 mins' },
                { id: 'two-pointer-technique', title: 'Two-Pointer Algorithms and Applications', completed: true, duration: '60 mins' },
                { id: 'sliding-window-patterns', title: 'Sliding Window: Fixed & Variable Sizes', completed: false, duration: '75 mins' }
            ]
        },
        {
            id: 'mod-2',
            title: 'Module 2: Linked Lists, Stacks & Queues',
            lessons: [
                { id: 'linked-list-structure', title: 'Singly & Doubly Linked List Mechanics', completed: false, duration: '55 mins' },
                { id: 'cycle-detection', title: 'Floyds Cycle Finding Algorithm', completed: false, duration: '40 mins' },
                { id: 'monotonic-stack', title: 'Monotonic Stacks & Next Greater Element', completed: false, duration: '70 mins' }
            ]
        },
        {
            id: 'mod-3',
            title: 'Module 3: Non-Linear Structures (Trees & BSTs)',
            lessons: [
                { id: 'binary-tree-traversals', title: 'Preorder, Inorder, and Postorder traversals', completed: false, duration: '60 mins' },
                { id: 'bst-operations', title: 'BST Search, Insert, and Deletion Techniques', completed: false, duration: '80 mins' }
            ]
        },
        {
            id: 'mod-4',
            title: 'Module 4: Dynamic Programming & Graphs',
            lessons: [
                { id: 'bfs-dfs-graphs', title: 'Graph Breadth-First & Depth-First Search', completed: false, duration: '75 mins' },
                { id: 'dijkstras-algorithm', title: 'Shortest Path: Dijkstras Mechanics', completed: false, duration: '90 mins' },
                { id: 'dp-memoization', title: 'Introduction to Memoization & Tabulation', completed: false, duration: '80 mins' }
            ]
        }
    ],

    // Practice Problems & Autograder test database
    assignments: [
        {
            id: 'two-sum',
            title: 'Two Sum',
            difficulty: 'Easy',
            category: 'Arrays',
            score: 100,
            description: `<p>Given an array of integers <code>nums</code> and an integer <code>target</code>, return <em>indices of the two numbers such that they add up to <code>target</code></em>.</p>
            <p>You may assume that each input would have <strong><em>exactly</em> one solution</strong>, and you may not use the <em>same</em> element twice.</p>
            <p>You can return the answer in any order.</p>`,
            constraints: `<ul>
                <li>2 &le; nums.length &le; 10<sup>4</sup></li>
                <li>-10<sup>9</sup> &le; nums[i] &le; 10<sup>9</sup></li>
                <li>-10<sup>9</sup> &le; target &le; 10<sup>9</sup></li>
                <li><strong>Only one valid answer exists.</strong></li>
            </ul>`,
            starterCode: `function twoSum(nums, target) {
    // Write your code here
    
}`,
            solutionTemplate: `function twoSum(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const diff = target - nums[i];
        if (map.has(diff)) {
            return [map.get(diff), i];
        }
        map.set(nums[i], i);
    }
    return [];
}`,
            testCases: [
                { input: '[[2,7,11,15], 9]', expected: '[0,1]', parsedInput: [[2,7,11,15], 9] },
                { input: '[[3,2,4], 6]', expected: '[1,2]', parsedInput: [[3,2,4], 6] },
                { input: '[[3,3], 6]', expected: '[0,1]', parsedInput: [[3,3], 6] }
            ]
        },
        {
            id: 'valid-parentheses',
            title: 'Valid Parentheses',
            difficulty: 'Easy',
            category: 'Stacks',
            score: 100,
            description: `<p>Given a string <code>s</code> containing just the characters <code>'('</code>, <code>')'</code>, <code>'{'</code>, <code>'}'</code>, <code>'['</code> and <code>']'</code>, determine if the input string is valid.</p>
            <p>An input string is valid if:</p>
            <ol>
                <li>Open brackets must be closed by the same type of brackets.</li>
                <li>Open brackets must be closed in the correct order.</li>
                <li>Every close bracket has a corresponding open bracket of the same type.</li>
            </ol>`,
            constraints: `<ul>
                <li>1 &le; s.length &le; 10<sup>4</sup></li>
                <li><code>s</code> consists of parentheses only <code>'()[]{}'</code>.</li>
            </ul>`,
            starterCode: `function isValid(s) {
    // Write your code here
    
}`,
            solutionTemplate: `function isValid(s) {
    const stack = [];
    const map = { ')': '(', '}': '{', ']': '[' };
    for (let char of s) {
        if (char === '(' || char === '{' || char === '[') {
            stack.push(char);
        } else {
            if (stack.pop() !== map[char]) return false;
        }
    }
    return stack.length === 0;
}`,
            testCases: [
                { input: '["()"]', expected: 'true', parsedInput: ["()"] },
                { input: '["()[]{}"]', expected: 'true', parsedInput: ["()[]{}"] },
                { input: '["(]"]', expected: 'false', parsedInput: ["(]"] }
            ]
        },
        {
            id: 'reverse-linked-list',
            title: 'Reverse Linked List',
            difficulty: 'Medium',
            category: 'Linked Lists',
            score: 200,
            description: `<p>Given the <code>head</code> of a singly linked list, reverse the list, and return <em>the reversed list</em>.</p>
            <p>We represent the linked list values as an array. For example: <code>[1,2,3,4,5]</code> becomes <code>[5,4,3,2,1]</code>.</p>`,
            constraints: `<ul>
                <li>The number of nodes in the list is the range <code>[0, 5000]</code>.</li>
                <li><code>-5000 &le; Node.val &le; 5000</code></li>
            </ul>`,
            starterCode: `// Node definition: { val, next }
function reverseList(head) {
    // Write your code here
    
}`,
            solutionTemplate: `function reverseList(head) {
    // Simulating node structure in array-based form for grading
    if (!head || !Array.isArray(head)) return [];
    return [...head].reverse();
}`,
            testCases: [
                { input: '[[1,2,3,4,5]]', expected: '[5,4,3,2,1]', parsedInput: [[1,2,3,4,5]] },
                { input: '[[1,2]]', expected: '[2,1]', parsedInput: [[1,2]] },
                { input: '[[]]', expected: '[]', parsedInput: [[]] }
            ]
        },
        {
            id: 'longest-common-subsequence',
            title: 'Longest Common Subsequence',
            difficulty: 'Hard',
            category: 'Dynamic Programming',
            score: 300,
            description: `<p>Given two strings <code>text1</code> and <code>text2</code>, return <em>the length of their longest common subsequence</em>. If there is no common subsequence, return <code>0</code>.</p>
            <p>A <strong>subsequence</strong> of a string is a new string generated from the original string with some characters (can be none) deleted without changing the relative order of the remaining characters. (e.g., <code>"ace"</code> is a subsequence of <code>"abcde"</code>).</p>`,
            constraints: `<ul>
                <li>1 &le; text1.length, text2.length &le; 1000</li>
                <li><code>text1</code> and <code>text2</code> consist of lowercase English characters only.</li>
            </ul>`,
            starterCode: `function longestCommonSubsequence(text1, text2) {
    // Write your code here
    
}`,
            solutionTemplate: `function longestCommonSubsequence(text1, text2) {
    const m = text1.length;
    const n = text2.length;
    const dp = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (text1[i-1] === text2[j-1]) {
                dp[i][j] = dp[i-1][j-1] + 1;
            } else {
                dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
            }
        }
    }
    return dp[m][n];
}`,
            testCases: [
                { input: '["abcde", "ace"]', expected: '3', parsedInput: ["abcde", "ace"] },
                { input: '["abc", "abc"]', expected: '3', parsedInput: ["abc", "abc"] },
                { input: '["abc", "def"]', expected: '0', parsedInput: ["abc", "def"] }
            ]
        }
    ]
};

// Router function to mount components based on active view
function router() {
    const mainView = document.getElementById('main-view');
    const pageTitle = document.getElementById('page-title');
    const view = AppState.activeView;

    // Highlight active nav item
    document.querySelectorAll('.nav-item').forEach(btn => {
        if (btn.getAttribute('data-view') === view) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update Title in Navbar
    const capitalTitle = view.charAt(0).toUpperCase() + view.slice(1);
    pageTitle.textContent = view === 'classroom' ? 'Live Classroom Session' : 
                            view === 'visualizer' ? 'DSA Sandbox & Visualizer' : capitalTitle;

    // Clear content
    mainView.innerHTML = '';

    // Route rendering to modules
    switch (view) {
        case 'dashboard':
            renderDashboard(mainView);
            break;
        case 'visualizer':
            renderVisualizer(mainView);
            break;
        case 'classroom':
            renderClassroom(mainView);
            break;
        case 'curriculum':
            renderCurriculum(mainView);
            break;
        case 'assignments':
            renderAssignments(mainView);
            break;
        case 'analytics':
            renderAnalytics(mainView);
            break;
        default:
            mainView.innerHTML = `<div class="premium-card">View not found</div>`;
    }
}

// Global update function to switch views
window.navigateTo = function(view) {
    AppState.activeView = view;
    router();
};

// Role switcher handlers
function setupRoleToggle() {
    const studentBtn = document.getElementById('role-student-btn');
    const instructorBtn = document.getElementById('role-instructor-btn');
    
    const avatar = document.getElementById('profile-avatar');
    const name = document.getElementById('profile-name');
    const roleLabel = document.getElementById('profile-role');

    studentBtn.addEventListener('click', () => {
        AppState.role = 'student';
        studentBtn.classList.add('active');
        instructorBtn.classList.remove('active');
        
        // Update user footer info
        avatar.textContent = AppState.user.studentAvatar;
        name.textContent = AppState.user.studentName;
        roleLabel.textContent = 'Student';
        avatar.style.background = 'linear-gradient(135deg, var(--secondary), var(--primary))';
        
        // Re-render
        router();
    });

    instructorBtn.addEventListener('click', () => {
        AppState.role = 'instructor';
        instructorBtn.classList.add('active');
        studentBtn.classList.remove('active');
        
        // Update user footer info
        avatar.textContent = AppState.user.instructorAvatar;
        name.textContent = AppState.user.instructorName;
        roleLabel.textContent = 'Instructor';
        avatar.style.background = 'linear-gradient(135deg, var(--warning), var(--danger))';
        
        // Re-render
        router();
    });
}

// Sidebar listeners
function setupSidebar() {
    const nav = document.getElementById('sidebar-nav');
    nav.addEventListener('click', (e) => {
        const item = e.target.closest('.nav-item');
        if (item) {
            const targetView = item.getAttribute('data-view');
            window.navigateTo(targetView);
        }
    });
}

// Initialise App
document.addEventListener('DOMContentLoaded', () => {
    setupRoleToggle();
    setupSidebar();
    router(); // First load
});
