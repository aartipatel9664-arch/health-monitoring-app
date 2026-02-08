/**
 * Vitals Monitor Module
 * Handles real-time vital signs monitoring and display
 */

const VitalsMonitor = {
    currentVitals: null,

    /**
     * Initialize vitals monitor
     */
    init: () => {
        VitalsMonitor.setupVitalCards();
    },

    /**
     * Setup vital cards interactivity
     */
    setupVitalCards: () => {
        const cards = document.querySelectorAll('.vital-card');
        cards.forEach(card => {
            card.addEventListener('mouseover', () => {
                card.style.transform = 'translateY(-8px)';
            });
            card.addEventListener('mouseout', () => {
                card.style.transform = 'translateY(0)';
            });
        });
    },

    /**
     * Update vital signs display
     */
    updateVitals: (vitals) => {
        VitalsMonitor.currentVitals = vitals;

        // Update Heart Rate
        VitalsMonitor.updateVital(
            'heartRate',
            vitals.heartRate,
            ' bpm',
            [60, 100],
            'vitalIcon.heart-rate'
        );

        // Update Blood Pressure
        VitalsMonitor.updateVital(
            'bloodPressure',
            `${vitals.sbp} / ${vitals.dbp}`,
            '',
            null,
            'vital-icon.blood-pressure'
        );

        // Update Blood Oxygen
        VitalsMonitor.updateVital(
            'bloodOxygen',
            vitals.bloodOxygen,
            ' %',
            [95, 100],
            'vital-icon.oxygen'
        );

        // Update Temperature
        VitalsMonitor.updateVital(
            'temperature',
            vitals.temperature,
            ' °C',
            [36.5, 37.5],
            'vital-icon.temperature'
        );

        // Update progress bars
        VitalsMonitor.updateProgressBars(vitals);

        // Update chart
        Charts.updateVitalsChart(vitals);
    },

    /**
     * Update individual vital display
     */
    updateVital: (elementId, value, unit, normalRange, iconSelector) => {
        const valueElement = document.getElementById(elementId);
        if (valueElement) {
            const displayValue = typeof value === 'string' ? value : value.toFixed(0);
            valueElement.textContent = displayValue + unit;
        }

        // Update status
        const statusElementId = elementId.replace('heart', 'heartRate').replace('blood', 'bp').replace('Oxygen', 'O2');
        let statusText = 'Normal';

        if (elementId === 'heartRate') {
            statusText = mockData.getVitalStatus('heartRate', value);
        } else if (elementId === 'bloodPressure') {
            const bpValues = value.split(' / ').map(Number);
            statusText = mockData.getVitalStatus('bloodPressure', bpValues);
        } else if (elementId === 'bloodOxygen') {
            statusText = mockData.getVitalStatus('bloodOxygen', value);
        } else if (elementId === 'temperature') {
            statusText = mockData.getVitalStatus('temperature', parseFloat(value));
        }

        const statusElement = document.getElementById(elementId + 'Status');
        if (statusElement) {
            statusElement.textContent = statusText;
            statusElement.style.color = Utils.getStatusColor(statusText.toLowerCase());
        }
    },

    /**
     * Update progress bars for vitals
     */
    updateProgressBars: (vitals) => {
        // Heart Rate bar (normal: 60-100 bpm)
        const heartRatePercent = Math.min(100, (vitals.heartRate / 120) * 100);
        const heartRateBar = document.getElementById('heartRateBar');
        if (heartRateBar) {
            heartRateBar.style.width = heartRatePercent + '%';
        }

        // Blood Pressure bar (using SBP, normal: <120 mmHg)
        const bpPercent = Math.min(100, (vitals.sbp / 180) * 100);
        const bpBar = document.getElementById('bpBar');
        if (bpBar) {
            bpBar.style.width = bpPercent + '%';
        }

        // Blood Oxygen bar (normal: 95-100%)
        const o2Percent = (vitals.bloodOxygen / 100) * 100;
        const o2Bar = document.getElementById('o2Bar');
        if (o2Bar) {
            o2Bar.style.width = o2Percent + '%';
        }

        // Temperature bar (normal: 36.5-37.5°C)
        const tempValue = parseFloat(vitals.temperature);
        const tempPercent = ((tempValue - 35) / 3) * 100;
        const tempBar = document.getElementById('tempBar');
        if (tempBar) {
            tempBar.style.width = Math.min(100, Math.max(0, tempPercent)) + '%';
        }
    },

    /**
     * Get current vitals
     */
    getVitals: () => {
        return VitalsMonitor.currentVitals;
    },

    /**
     * Start continuous monitoring
     */
    startMonitoring: (interval = 3000) => {
        VitalsMonitor.monitoringInterval = setInterval(() => {
            const newVitals = mockData.generateVitals();
            VitalsMonitor.updateVitals(newVitals);
        }, interval);
    },

    /**
     * Stop monitoring
     */
    stopMonitoring: () => {
        if (VitalsMonitor.monitoringInterval) {
            clearInterval(VitalsMonitor.monitoringInterval);
        }
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = VitalsMonitor;
}
