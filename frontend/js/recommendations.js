/**
 * Recommendations Module
 * Generates and displays AI-powered health recommendations
 */

const RecommendationsModule = {
    /**
     * Initialize recommendations
     */
    init: () => {
        RecommendationsModule.displayRecommendations();
    },

    /**
     * Display recommendations
     */
    displayRecommendations: () => {
        const vitals = Dashboard.getVitals() || mockData.generateVitals();
        const score = Dashboard.getScore() || mockData.calculateHealthScore(vitals);
        
        const recommendations = mockData.generateRecommendations(vitals, score);
        RecommendationsModule.renderRecommendations(recommendations);
    },

    /**
     * Render recommendations to DOM
     */
    renderRecommendations: (recommendations) => {
        const container = document.getElementById('recommendationsList');
        if (!container) return;

        container.innerHTML = '';

        recommendations.forEach((rec, index) => {
            const item = document.createElement('div');
            item.className = 'recommendation-item';
            item.style.animation = `slideInUp 0.6s ease-out ${index * 0.1}s both`;

            item.innerHTML = `
                <div class="recommendation-header">
                    <div class="recommendation-icon">${rec.icon}</div>
                    <div class="recommendation-title">${rec.title}</div>
                </div>
                <p class="recommendation-text">${rec.text}</p>
                <span class="recommendation-priority priority-${rec.priority}">${rec.priority} Priority</span>
            `;

            container.appendChild(item);
        });
    },

    /**
     * Refresh recommendations based on current vitals
     */
    refresh: () => {
        RecommendationsModule.displayRecommendations();
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RecommendationsModule;
}
