/**
 * Charts Configuration Module
 * Configures and initializes all Chart.js charts for the dashboard
 */

const Charts = {
    instances: {},

    /**
     * Initialize all charts
     */
    initializeAll: () => {
        Charts.initVitalsChart();
        Charts.initCompressionChart();
        Charts.initWeeklyTrendChart();
        Charts.initActivityChart();
        Charts.initSleepChart();
        Charts.initCalorieChart();
        Charts.initResourceChart();
    },

    /**
     * Vital Signs Trend Chart
     */
    initVitalsChart: () => {
        const ctx = document.getElementById('vitalsChart');
        if (!ctx) return;

        const historicalData = mockData.getHistoricalVitals();

        Charts.instances.vitals = new Chart(ctx, {
            type: 'line',
            data: {
                labels: historicalData.map(d => d.time),
                datasets: [
                    {
                        label: 'Heart Rate (bpm)',
                        data: historicalData.map(d => d.heartRate),
                        borderColor: '#FF6B6B',
                        backgroundColor: 'rgba(255, 107, 107, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 4,
                        pointBackgroundColor: '#FF6B6B',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2
                    },
                    {
                        label: 'Blood Oxygen (%)',
                        data: historicalData.map(d => d.bloodOxygen),
                        borderColor: '#00E5CC',
                        backgroundColor: 'rgba(0, 229, 204, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 4,
                        pointBackgroundColor: '#00E5CC',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2
                    },
                    {
                        label: 'Temperature (°C)',
                        data: historicalData.map(d => d.temperature),
                        borderColor: '#FFD93D',
                        backgroundColor: 'rgba(255, 217, 61, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 4,
                        pointBackgroundColor: '#FFD93D',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                interaction: {
                    mode: 'index',
                    intersect: false
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            usePointStyle: true,
                            padding: 20,
                            font: { size: 12, weight: '600' },
                            color: '#1A3A3A'
                        }
                    },
                    filler: {
                        propagate: true
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        grid: { color: 'rgba(0, 0, 0, 0.05)' },
                        ticks: { font: { size: 11 }, color: '#6B8A8A' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { size: 11 }, color: '#6B8A8A' }
                    }
                }
            }
        });
    },

    /**
     * Data Compression Chart
     */
    initCompressionChart: () => {
        const ctx = document.getElementById('compressionChart');
        if (!ctx) return;

        const data = mockData.getCompressionData();

        Charts.instances.compression = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'Data Size (MB)',
                    data: data.data,
                    backgroundColor: [
                        'rgba(255, 107, 107, 0.8)',
                        'rgba(0, 229, 204, 0.8)',
                        'rgba(0, 180, 166, 0.8)'
                    ],
                    borderColor: [
                        '#FF6B6B',
                        '#00E5CC',
                        '#00B4A6'
                    ],
                    borderWidth: 2,
                    borderRadius: 8,
                    barPercentage: 0.7
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0, 0, 0, 0.05)' },
                        ticks: { font: { size: 11 }, color: '#6B8A8A' }
                    },
                    y: {
                        grid: { display: false },
                        ticks: { font: { size: 11 }, color: '#1A3A3A', weight: '600' }
                    }
                }
            }
        });
    },

    /**
     * Weekly Health Score Trend Chart
     */
    initWeeklyTrendChart: () => {
        const ctx = document.getElementById('weeklyTrendChart');
        if (!ctx) return;

        const weeklyData = mockData.getWeeklyTrend();

        Charts.instances.weeklyTrend = new Chart(ctx, {
            type: 'line',
            data: {
                labels: weeklyData.map(d => d.day),
                datasets: [{
                    label: 'Health Score',
                    data: weeklyData.map(d => d.score),
                    borderColor: '#00B4A6',
                    backgroundColor: 'rgba(0, 180, 166, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 6,
                    pointBackgroundColor: '#00B4A6',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        labels: {
                            font: { size: 12, weight: '600' },
                            color: '#1A3A3A',
                            padding: 15
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: 'rgba(0, 0, 0, 0.05)' },
                        ticks: { font: { size: 11 }, color: '#6B8A8A' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { size: 11 }, color: '#6B8A8A' }
                    }
                }
            }
        });
    },

    /**
     * Activity Distribution Pie Chart
     */
    initActivityChart: () => {
        const ctx = document.getElementById('activityChart');
        if (!ctx) return;

        const activityData = mockData.getActivityDistribution();

        Charts.instances.activity = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: activityData.map(d => d.label),
                datasets: [{
                    data: activityData.map(d => d.value),
                    backgroundColor: [
                        'rgba(255, 107, 107, 0.8)',
                        'rgba(255, 217, 61, 0.8)',
                        'rgba(0, 229, 204, 0.8)',
                        'rgba(0, 180, 166, 0.8)'
                    ],
                    borderColor: [
                        '#FF6B6B',
                        '#FFD93D',
                        '#00E5CC',
                        '#00B4A6'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            font: { size: 11 },
                            color: '#1A3A3A',
                            padding: 15
                        }
                    }
                }
            }
        });
    },

    /**
     * Sleep Pattern Bar Chart
     */
    initSleepChart: () => {
        const ctx = document.getElementById('sleepChart');
        if (!ctx) return;

        const sleepData = mockData.getSleepPattern();

        Charts.instances.sleep = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: sleepData.labels,
                datasets: [{
                    label: 'Sleep Hours',
                    data: sleepData.data,
                    backgroundColor: [
                        'rgba(0, 181, 166, 0.8)',
                        'rgba(0, 181, 166, 0.8)',
                        'rgba(0, 229, 204, 0.8)',
                        'rgba(0, 181, 166, 0.8)',
                        'rgba(0, 181, 166, 0.8)',
                        'rgba(0, 229, 204, 0.8)',
                        'rgba(0, 229, 204, 0.8)'
                    ],
                    borderColor: '#00B4A6',
                    borderWidth: 2,
                    borderRadius: 8,
                    barPercentage: 0.7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                indexAxis: undefined,
                plugins: {
                    legend: {
                        display: true,
                        labels: {
                            font: { size: 11 },
                            color: '#1A3A3A'
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 10,
                        grid: { color: 'rgba(0, 0, 0, 0.05)' },
                        ticks: { font: { size: 11 }, color: '#6B8A8A' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { size: 11 }, color: '#6B8A8A' }
                    }
                }
            }
        });
    },

    /**
     * Calorie Burn Line Chart
     */
    initCalorieChart: () => {
        const ctx = document.getElementById('calorieChart');
        if (!ctx) return;

        const calorieData = mockData.getCalorieBurnData();

        Charts.instances.calorie = new Chart(ctx, {
            type: 'line',
            data: {
                labels: calorieData.labels,
                datasets: [{
                    label: 'Calories Burned',
                    data: calorieData.data,
                    borderColor: '#FF9500',
                    backgroundColor: 'rgba(255, 149, 0, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointBackgroundColor: '#FF9500',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        labels: {
                            font: { size: 11 },
                            color: '#1A3A3A'
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0, 0, 0, 0.05)' },
                        ticks: { font: { size: 11 }, color: '#6B8A8A' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { font: { size: 11 }, color: '#6B8A8A' }
                    }
                }
            }
        });
    },

    /**
     * Resource Utilization Radar Chart
     */
    initResourceChart: () => {
        const ctx = document.getElementById('resourceChart');
        if (!ctx) return;

        const resourceData = mockData.getResourceUtilization();

        Charts.instances.resource = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: resourceData.labels,
                datasets: [{
                    label: 'Utilization %',
                    data: resourceData.data,
                    borderColor: '#00B4A6',
                    backgroundColor: 'rgba(0, 180, 166, 0.2)',
                    borderWidth: 2,
                    pointBackgroundColor: '#00B4A6',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        labels: {
                            font: { size: 11 },
                            color: '#1A3A3A'
                        }
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: 'rgba(0, 0, 0, 0.05)' },
                        ticks: { font: { size: 10 }, color: '#6B8A8A', stepSize: 20 }
                    }
                }
            }
        });
    },

    /**
     * Update vital signs chart with new data
     */
    updateVitalsChart: (vitals) => {
        if (!Charts.instances.vitals) return;

        const historicalData = mockData.getHistoricalVitals();
        Charts.instances.vitals.data.labels = historicalData.map(d => d.time);
        Charts.instances.vitals.data.datasets[0].data = historicalData.map(d => d.heartRate);
        Charts.instances.vitals.data.datasets[1].data = historicalData.map(d => d.bloodOxygen);
        Charts.instances.vitals.data.datasets[2].data = historicalData.map(d => d.temperature);
        Charts.instances.vitals.update('none');
    },

    /**
     * Destroy all chart instances
     */
    destroyAll: () => {
        Object.values(Charts.instances).forEach(chart => {
            if (chart) chart.destroy();
        });
        Charts.instances = {};
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Charts;
}
