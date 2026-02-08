/**
 * Main Application Module
 * Initializes and orchestrates the entire health monitoring dashboard
 */

const App = {
    version: '1.0.0',
    isInitialized: false,

    /**
     * Initialize the application
     */
    init: () => {
        console.log('🏥 Health Monitor Pro v' + App.version);
        console.log('Initializing application...');

        try {
            // Initialize modules in order
            Dashboard.init();
            VitalsMonitor.init();
            Charts.initializeAll();
            RecommendationsModule.init();

            // Add navigation listener
            App.setupNavigation();

            // Load initial data
            App.loadInitialData();

            // Setup auto-refresh
            App.setupAutoRefresh();

            App.isInitialized = true;
            console.log('✅ Application initialized successfully');
            Utils.showToast('Dashboard loaded successfully', 'success', 2000);

        } catch (error) {
            console.error('❌ Initialization error:', error);
            Utils.showToast('Error loading dashboard', 'error', 3000);
        }
    },

    /**
     * Load initial data
     */
    loadInitialData: () => {
        console.log('📊 Loading initial health data...');

        // Generate initial vitals
        Dashboard.vitals = mockData.generateVitals();

        // Update all displays
        Dashboard.updateAllMetrics();

        // Load compression metrics
        App.updateCompressionMetrics();

        console.log('📈 Initial data loaded');
    },

    /**
     * Setup navigation between sections
     */
    setupNavigation: () => {
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                // Remove active class from all links
                navLinks.forEach(l => l.classList.remove('active'));

                // Add active class to clicked link
                link.classList.add('active');

                // Get target section
                const target = link.getAttribute('href');
                const section = document.querySelector(target);

                if (section) {
                    // Smooth scroll to section
                    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    },

    /**
     * Setup auto-refresh of data
     */
    setupAutoRefresh: () => {
        // Auto-refresh recommendations every 5 minutes
        setInterval(() => {
            if (Dashboard.isMonitoring) {
                RecommendationsModule.refresh();
            }
        }, 5 * 60 * 1000);

        console.log('🔄 Auto-refresh activated');
    },

    /**
     * Update compression metrics display
     */
    updateCompressionMetrics: () => {
        const metrics = mockData.getCompressionMetrics();

        // Update original size
        const originalSizeEl = document.getElementById('originalSize');
        if (originalSizeEl) {
            originalSizeEl.textContent = Utils.formatFileSize(metrics.originalSize);
        }

        // Update compressed size
        const compressedSizeEl = document.getElementById('compressedSize');
        if (compressedSizeEl) {
            compressedSizeEl.textContent = Utils.formatFileSize(metrics.compressedSize);
        }

        // Update compression ratio
        const ratioEl = document.getElementById('compressionRatio');
        if (ratioEl) {
            ratioEl.textContent = metrics.compressionRatio + '%';
        }

        // Update progress bars
        const originalBar = document.querySelector('.compression-bar-original');
        const compressedBar = document.querySelector('.compression-bar-compressed');

        if (originalBar && compressedBar) {
            const ratio = (metrics.compressedSize / metrics.originalSize) * 100;
            compressedBar.style.width = ratio + '%';
        }
    },

    /**
     * Utility method to get application status
     */
    getStatus: () => {
        return {
            version: App.version,
            initialized: App.isInitialized,
            monitoring: Dashboard.isMonitoring,
            currentScore: Dashboard.getScore(),
            vitals: Dashboard.getVitals()
        };
    }
};

/**
 * Wait for DOM to be fully loaded before initializing
 */
document.addEventListener('DOMContentLoaded', () => {
    // Small delay to ensure all resources are loaded
    setTimeout(() => {
        App.init();
    }, 100);
});

/**
 * Handle page unload - cleanup
 */
window.addEventListener('beforeunload', () => {
    Dashboard.stopLiveUpdate();
    VitalsMonitor.stopMonitoring();
    Charts.destroyAll();
});

/**
 * Handle visibility change - pause monitoring when tab is not visible
 */
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('⏸️ Dashboard paused (tab hidden)');
        if (Dashboard.isMonitoring) {
            Dashboard.stopLiveUpdate();
        }
    } else {
        console.log('▶️ Dashboard resumed (tab visible)');
        if (Dashboard.isMonitoring) {
            Dashboard.startLiveUpdate();
        }
    }
});

// Export for use in other contexts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = App;
}
