/**
 * Dashboard Module
 * Manages health score display and dashboard functionality
 */

const Dashboard = {
    currentScore: 0,
    maxScore: 100,
    vitals: null,
    isMonitoring: false,

    /**
     * Initialize dashboard
     */
    init: () => {
        Dashboard.setupGradient();
        Dashboard.attachEventListeners();
    },

    /**
     * Setup SVG gradient for progress ring
     */
    setupGradient: () => {
        const svg = document.querySelector('.progress-ring-svg');
        if (!svg) return;

        // Add gradient definition if not exists
        if (!svg.querySelector('defs')) {
            const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
            const gradient = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
            gradient.id = 'gradientGreen';
            gradient.setAttribute('x1', '0%');
            gradient.setAttribute('y1', '0%');
            gradient.setAttribute('x2', '100%');
            gradient.setAttribute('y2', '100%');

            const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
            stop1.setAttribute('offset', '0%');
            stop1.setAttribute('stop-color', '#00B4A6');

            const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
            stop2.setAttribute('offset', '100%');
            stop2.setAttribute('stop-color', '#00E5CC');

            gradient.appendChild(stop1);
            gradient.appendChild(stop2);
            defs.appendChild(gradient);
            svg.appendChild(defs);
        }
    },

    /**
     * Attach event listeners to dashboard buttons
     */
    attachEventListeners: () => {
        const startBtn = document.getElementById('startMonitoring');
        const refreshBtn = document.getElementById('refreshData');

        if (startBtn) {
            startBtn.addEventListener('click', Dashboard.toggleMonitoring);
        }

        if (refreshBtn) {
            refreshBtn.addEventListener('click', Dashboard.refreshData);
        }
    },

    /**
     * Toggle monitoring status
     */
    toggleMonitoring: () => {
        const startBtn = document.getElementById('startMonitoring');
        Dashboard.isMonitoring = !Dashboard.isMonitoring;

        if (Dashboard.isMonitoring) {
            startBtn.textContent = 'Stop Monitoring';
            startBtn.classList.add('monitoring');
            Utils.showToast('Health monitoring started', 'success');
            Dashboard.startLiveUpdate();
        } else {
            startBtn.textContent = 'Start Monitoring';
            startBtn.classList.remove('monitoring');
            Utils.showToast('Health monitoring stopped', 'info');
            Dashboard.stopLiveUpdate();
        }
    },

    /**
     * Start live data updates
     */
    startLiveUpdate: () => {
        Dashboard.liveUpdateInterval = setInterval(() => {
            Dashboard.updateAllMetrics();
        }, 3000); // Update every 3 seconds
    },

    /**
     * Stop live data updates
     */
    stopLiveUpdate: () => {
        if (Dashboard.liveUpdateInterval) {
            clearInterval(Dashboard.liveUpdateInterval);
        }
    },

    /**
     * Refresh all data
     */
    refreshData: () => {
        Utils.showToast('Refreshing health data...', 'info');
        Dashboard.updateAllMetrics();
        Charts.updateVitalsChart();
    },

    /**
     * Update all metrics
     */
    updateAllMetrics: () => {
        Dashboard.vitals = mockData.generateVitals();
        Dashboard.updateHealthScore();
        VitalsMonitor.updateVitals(Dashboard.vitals);
        Dashboard.updateQuickStats();
    },

    /**
     * Update health score and circular progress
     */
    updateHealthScore: () => {
        const score = mockData.calculateHealthScore(Dashboard.vitals);
        const status = mockData.getHealthStatus(score);

        Dashboard.currentScore = score;

        // Animate progress ring
        const circle = document.getElementById('progressRing');
        if (circle) {
            const radius = circle.r.baseVal.value;
            const circumference = radius * 2 * Math.PI;
            const offset = circumference - (score / 100) * circumference;

            circle.style.strokeDasharray = `${circumference} ${circumference}`;
            circle.style.strokeDashoffset = offset;

            // Color the circle based on score
            const statusColor = Utils.getStatusColor(status.indicator);
            circle.style.stroke = statusColor;
        }

        // Update score value
        const scoreElement = document.getElementById('healthScore');
        if (scoreElement) {
            Utils.animateValue(
                scoreElement,
                parseInt(scoreElement.textContent) || 0,
                score,
                500,
                (val) => val
            );
        }

        // Update status message
        const statusMsg = document.getElementById('statusMessage');
        if (statusMsg) {
            statusMsg.textContent = status.status;
        }

        // Update indicator
        const indicator = document.getElementById('statusIndicator');
        if (indicator) {
            indicator.textContent = '●';
            indicator.className = `indicator ${status.indicator}`;
        }

        const indicatorText = document.getElementById('indicatorText');
        if (indicatorText) {
            indicatorText.textContent = status.status;
        }
    },

    /**
     * Update quick stats counters
     */
    updateQuickStats: () => {
        // Simulate stats distribution
        const stats = {
            excellent: Math.floor(Math.random() * 30),
            good: Math.floor(Math.random() * 40),
            fair: Math.floor(Math.random() * 20),
            warning: Math.floor(Math.random() * 10)
        };

        document.getElementById('statExcellent').textContent = stats.excellent;
        document.getElementById('statGood').textContent = stats.good;
        document.getElementById('statFair').textContent = stats.fair;
        document.getElementById('statWarning').textContent = stats.warning;
    },

    /**
     * Get current health score
     */
    getScore: () => {
        return Dashboard.currentScore;
    },

    /**
     * Get current vitals
     */
    getVitals: () => {
        return Dashboard.vitals;
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Dashboard;
}
