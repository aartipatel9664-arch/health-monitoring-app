/**
 * Mock Data Module
 * Provides simulated health data for the dashboard
 */

const mockData = {
    /**
     * Generate random vital signs within realistic ranges
     */
    generateVitals: () => {
        return {
            heartRate: Math.floor(Math.random() * (100 - 60) + 60), // 60-100 bpm
            sbp: Math.floor(Math.random() * (140 - 100) + 100), // Systolic BP: 100-140
            dbp: Math.floor(Math.random() * (90 - 60) + 60), // Diastolic BP: 60-90
            bloodOxygen: Math.floor(Math.random() * (100 - 95) + 95), // SpO2: 95-100%
            temperature: (Math.random() * (37.5 - 36.5) + 36.5).toFixed(1), // 36.5-37.5°C
            timestamp: new Date().toISOString()
        };
    },

    /**
     * Calculate health score based on vitals (0-100)
     */
    calculateHealthScore: (vitals) => {
        let score = 100;

        // Heart rate scoring (60-100 is ideal)
        if (vitals.heartRate < 60 || vitals.heartRate > 100) score -= 10;

        // Blood pressure scoring (120/80 is ideal)
        const bpScore = Math.abs(vitals.sbp - 120) + Math.abs(vitals.dbp - 80);
        score -= Math.min(20, bpScore / 2);

        // Blood oxygen scoring (95-100% is ideal)
        if (vitals.bloodOxygen < 95) score -= 25;
        if (vitals.bloodOxygen < 90) score -= 50;

        // Temperature scoring (36.5-37.5°C is ideal)
        const tempDiff = Math.abs(vitals.temperature - 37);
        score -= Math.min(15, tempDiff * 10);

        return Math.max(0, Math.min(100, Math.round(score)));
    },

    /**
     * Get status based on health score
     */
    getHealthStatus: (score) => {
        if (score >= 85) return { status: 'Excellent', indicator: 'excellent' };
        if (score >= 70) return { status: 'Good', indicator: 'good' };
        if (score >= 55) return { status: 'Fair', indicator: 'fair' };
        return { status: 'Warning', indicator: 'warning' };
    },

    /**
     * Get vital status (Normal, Elevated, Critical)
     */
    getVitalStatus: (type, value) => {
        switch (type) {
            case 'heartRate':
                if (value >= 60 && value <= 100) return 'Normal';
                if (value >= 40 && value < 60) return 'Low';
                return 'Elevated';

            case 'bloodPressure':
                const [sbp, dbp] = value;
                if (sbp < 120 && dbp < 80) return 'Normal';
                if (sbp < 130 && dbp < 80) return 'Elevated';
                if (sbp < 140 || dbp < 90) return 'High Stage 1';
                return 'High Stage 2';

            case 'bloodOxygen':
                if (value >= 95) return 'Normal';
                if (value >= 90) return 'Low';
                return 'Critical';

            case 'temperature':
                if (value >= 36.5 && value <= 37.5) return 'Normal';
                if (value < 36.5) return 'Low';
                return 'Elevated';

            default:
                return 'Unknown';
        }
    },

    /**
     * Historical vital signs data (simulated)
     */
    getHistoricalVitals: () => {
        const data = [];
        const now = new Date();

        for (let i = 11; i >= 0; i--) {
            const time = new Date(now - i * 60 * 60 * 1000);
            data.push({
                time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                heartRate: Math.floor(Math.random() * (95 - 65) + 65),
                bloodOxygen: Math.floor(Math.random() * (100 - 96) + 96),
                temperature: (Math.random() * (37.2 - 36.8) + 36.8).toFixed(1)
            });
        }

        return data;
    },

    /**
     * Weekly health score trend data
     */
    getWeeklyTrend: () => {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
        return days.map(day => ({
            day,
            score: Math.floor(Math.random() * (95 - 70) + 70)
        }));
    },

    /**
     * Simulated medical data compression metrics
     */
    getCompressionMetrics: () => {
        return {
            originalSize: 2.5 * 1024 * 1024, // 2.5 MB in bytes
            compressedSize: 845 * 1024, // 845 KB in bytes
            compressionRatio: 66
        };
    },

    /**
     * AI-based recommendations based on vitals
     */
    generateRecommendations: (vitals, healthScore) => {
        const recommendations = [];

        // Heart rate based recommendations
        if (vitals.heartRate > 100) {
            recommendations.push({
                icon: '❤️',
                title: 'High Heart Rate',
                text: 'Your heart rate is elevated. Try relaxing exercises or meditation to help bring it down.',
                priority: 'medium'
            });
        }

        // Blood pressure based recommendations
        if (vitals.sbp > 140 || vitals.dbp > 90) {
            recommendations.push({
                icon: '🩸',
                title: 'High Blood Pressure',
                text: 'Consider reducing salt intake and increasing physical activity. Consult your doctor if persistent.',
                priority: 'high'
            });
        }

        // Blood oxygen based recommendations
        if (vitals.bloodOxygen < 95) {
            recommendations.push({
                icon: '🫁',
                title: 'Low Blood Oxygen',
                text: 'Increase oxygen intake by spending time outdoors and doing deep breathing exercises.',
                priority: 'high'
            });
        }

        // Temperature based recommendations
        if (vitals.temperature > 37.5 || vitals.temperature < 36.5) {
            recommendations.push({
                icon: '🌡️',
                title: 'Abnormal Temperature',
                text: 'Monitor your temperature closely. Stay hydrated and rest adequately.',
                priority: 'medium'
            });
        }

        // General health recommendations based on score
        if (healthScore >= 85) {
            recommendations.push({
                icon: '✅',
                title: 'Excellent Health',
                text: 'Keep up your current lifestyle! Continue with regular exercise and balanced nutrition.',
                priority: 'low'
            });
        } else if (healthScore >= 70) {
            recommendations.push({
                icon: '💪',
                title: 'Maintain Good Health',
                text: 'Your health is good. Consider adding more physical activity and improving sleep quality.',
                priority: 'low'
            });
        } else if (healthScore < 55) {
            recommendations.push({
                icon: '⚠️',
                title: 'Health Attention Required',
                text: 'Your health metrics need attention. Schedule a check-up with your healthcare provider.',
                priority: 'high'
            });
        }

        // Lifestyle recommendations
        if (recommendations.length < 4) {
            recommendations.push({
                icon: '🏃',
                title: 'Stay Active',
                text: 'Aim for at least 150 minutes of moderate exercise per week to maintain optimal health.',
                priority: 'low'
            });
        }

        return recommendations.slice(0, 4); // Return max 4 recommendations
    },

    /**
     * Activity distribution data
     */
    getActivityDistribution: () => {
        return [
            { label: 'Sedentary', value: 35 },
            { label: 'Light Activity', value: 30 },
            { label: 'Moderate Activity', value: 25 },
            { label: 'Intense Activity', value: 10 }
        ];
    },

    /**
     * Sleep pattern data
     */
    getSleepPattern: () => {
        return {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            data: [7.5, 6.8, 7.2, 6.5, 7.0, 8.5, 8.0]
        };
    },

    /**
     * Calorie burn data
     */
    getCalorieBurnData: () => {
        return {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            data: [450, 520, 480, 510, 495, 620, 580]
        };
    },

    /**
     * Resource utilization data
     */
    getResourceUtilization: () => {
        return {
            labels: ['CPU', 'Memory', 'Storage', 'Network'],
            data: [32, 45, 68, 28]
        };
    },

    /**
     * Compression data for charts
     */
    getCompressionData: () => {
        return {
            labels: ['Original', 'Compressed', 'Saved'],
            data: [2.5, 0.845, 1.655]
        };
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = mockData;
}
