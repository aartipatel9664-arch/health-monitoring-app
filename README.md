# 🏥 Health Monitoring Dashboard

A modern, AI-powered health monitoring web application built with HTML, CSS, JavaScript, Chart.js, and optional Flask backend. This professional dashboard provides real-time vital signs monitoring, AI-based health recommendations, wellness analytics, and cost/performance optimization metrics.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Status](https://img.shields.io/badge/status-active-success.svg)

---

## 🌟 Features

### 📊 **Health Score Dashboard**
- Dynamic health score calculation (0–100 scale)
- Circular progress indicator with gradient colors
- Real-time status indicators (Excellent, Good, Fair, Warning)
- Quick statistics display with color-coded categories
- Smooth animations and transitions

### 💓 **Real-Time Vital Signs Monitoring**
- **Heart Rate (bpm)** - with normal range indicator
- **Blood Pressure (mmHg)** - systolic/diastolic readings
- **Blood Oxygen Level (%)** - SpO2 saturation monitoring
- **Temperature (°C)** - body temperature tracking
- Live progress bars for each vital
- 12-hour historical trend chart with multi-line graph

### 📈 **Medical Data Compression Metrics**
- Original file size display
- Compressed file size calculation
- Compression ratio percentage
- Visual compression bar chart
- Cost-effective data transmission statistics

### 🤖 **AI-Powered Health Recommendations**
- Rule-based recommendation engine
- Priority-based suggestions (Low, Medium, High)
- Context-aware recommendations based on vitals
- Actionable health insights
- Emoji-enhanced visual indicators

### 📉 **Wellness Trends & Analytics**
- Weekly health score trend chart
- Activity distribution pie chart
- Sleep pattern analysis
- Calorie burn tracking
- 4-chart analytics dashboard
- Interactive Chart.js visualizations

### ⚙️ **Cost & Performance Optimization**
- API response time metrics
- Data processing speed statistics
- Cache hit rate analysis
- System uptime monitoring
- Cost breakdown by category
- Resource utilization radar chart

### 🎨 **Modern UI/UX**
- Light blue and green color theme
- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Gradient backgrounds
- Professional dashboard layout
- Accessible navigation bar
- Toast notifications

---

## 🛠️ Tech Stack

### **Frontend**
- **HTML5** - Semantic markup structure
- **CSS3** - Advanced styling with gradients and animations
- **Vanilla JavaScript (ES6+)** - No dependencies, pure JS
- **Chart.js** - Interactive data visualization
- **Responsive Design** - Mobile-first approach

### **Backend (Optional)**
- **Python 3.8+** - Server-side logic
- **Flask** - Lightweight web framework
- **Flask-CORS** - Cross-Origin Resource Sharing
- **NumPy & Pandas** - Data processing (optional)
- **scikit-learn** - Machine learning (optional)

---

## 📁 Project Structure

```
health-monitoring-app/
├── frontend/
│   ├── index.html                 # Main dashboard page
│   ├── css/
│   │   └── styles.css             # All styling (light blue/green theme)
│   ├── js/
│   │   ├── app.js                 # Main application initialization
│   │   ├── dashboard.js           # Health score and dashboard logic
│   │   ├── vitals-monitor.js      # Vital signs monitoring
│   │   ├── recommendations.js     # AI recommendations display
│   │   ├── charts.js              # Chart.js configurations
│   │   └── utils.js               # Utility functions
│   └── data/
│       └── mock-data.js           # Simulated health data generator
│
├── backend/
│   ├── app.py                     # Flask application entry point
│   ├── config.py                  # Configuration management
│   ├── requirements.txt           # Python dependencies
│   └── api/
│       └── routes.py              # REST API endpoints
│
├── README.md                      # This file
└── .gitignore                     # Git ignore rules
```

---

## 🚀 Quick Start

### **Frontend Only (No Backend)**

1. **Clone or Download the Project**
   ```bash
   cd health-monitoring-app/frontend
   ```

2. **Open in Browser**
   - Simply open `index.html` in your web browser
   - Or use a local server for better performance:

   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   ```

3. **Access the Dashboard**
   - Open http://localhost:8000 in your browser

### **With Flask Backend**

#### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)

#### Backend Setup

1. **Navigate to Backend Directory**
   ```bash
   cd health-monitoring-app/backend
   ```

2. **Create Virtual Environment** (recommended)
   ```bash
   # Windows
   python -m venv venv
   venv\Scripts\activate
   
   # macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run Flask Server**
   ```bash
   python app.py
   ```

5. **Access Backend API**
   - API Status: http://localhost:5000/health
   - API Docs: http://localhost:5000/api/docs
   - GET Vitals: http://localhost:5000/api/vitals
   - GET Recommendations: http://localhost:5000/api/recommendations

#### Frontend with Backend

1. **Open Frontend**
   ```bash
   cd ../frontend
   python -m http.server 8001  # Use different port to avoid conflicts
   ```

2. **Modify Frontend to Use Backend**
   - Edit `js/app.js` to fetch from backend API
   - Example: `fetch('http://localhost:5000/api/vitals')`

---

## 📖 How to Use

### **Dashboard Controls**
- **Start Monitoring** - Begin real-time health monitoring (data updates every 3 seconds)
- **Refresh Data** - Manually refresh all health metrics
- **Navigation** - Use navbar to jump between sections (Dashboard, Vitals, Analytics, Recommendations)

### **Understanding Health Score**
- **85-100** - Excellent Health (Green)
- **70-84** - Good Health (Yellow)
- **55-69** - Fair Health (Orange)
- **Below 55** - Warning (Red)

### **Vital Signs Normal Ranges**
- **Heart Rate**: 60-100 bpm
- **Blood Pressure**: <120/<80 mmHg (Normal)
- **Blood Oxygen**: ≥95% (Healthy)
- **Temperature**: 36.5-37.5°C

---

## 🔧 API Endpoints (Backend)

### **GET /api/health**
Get current health status with vitals and score.

```bash
curl http://localhost:5000/api/health
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "vitals": {
      "heartRate": 72,
      "sbp": 120,
      "dbp": 80,
      "bloodOxygen": 98,
      "temperature": 37.0,
      "timestamp": "2026-02-08T10:30:00.000Z"
    },
    "healthScore": 85
  }
}
```

### **GET /api/vitals**
Get current vital signs.

### **GET /api/vitals/history?hours=12**
Get historical vital signs data.

### **GET /api/recommendations**
Get AI-powered health recommendations.

### **GET /api/analytics/weekly**
Get weekly health analytics.

### **GET /api/compression/metrics**
Get medical data compression metrics.

### **GET /api/performance/metrics**
Get system performance metrics.

### **GET /api/cost/analysis**
Get cost analysis data.

### **GET /api/docs**
Get API documentation.

---

## 🎨 Color Scheme

The dashboard uses a modern **Light Blue and Green** theme:

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Blue | `#00B4A6` | Main accent, charts |
| Primary Green | `#00E5CC` | Highlights, progress rings |
| Light Blue | `#E0F7F6` | Backgrounds |
| Light Green | `#E8F8F6` | Card backgrounds |
| Success | `#10B981` | Positive indicators |
| Warning | `#F59E0B` | Caution alerts |
| Danger | `#EF4444` | Critical alerts |
| Dark Blue | `#0A5C5A` | Text, headings |

---

## 📱 Responsive Breakpoints

- **Desktop** (>1024px) - Full featured dashboard
- **Tablet** (768px - 1024px) - Optimized grid layout
- **Mobile** (<768px) - Single column layout with stacked cards

---

## 🔐 Security Features

- Input sanitization to prevent XSS attacks
- CORS enabled for secure API communication
- Environment-based configuration
- HTTPS-ready (set `SESSION_COOKIE_SECURE = True` in production)
- No sensitive data in frontend code

---

## 📊 Mock Data Features

The application includes realistic mock data generation:

- **Health Metrics** - Realistic vital sign simulation
- **Health Score Calculation** - AI-based scoring algorithm
- **Recommendations Engine** - Rule-based recommendation logic
- **Analytics** - Weekly trends and activity distribution
- **Compression Data** - Realistic compression metrics

---

## ⚡ Performance Optimizations

- Lazy loading of charts
- Debounced API calls
- Efficient DOM updates
- CSS animations over JavaScript
- Minimal dependencies
- Compression metrics tracking
- Cache hit rate monitoring

---

## 🛣️ Future Improvements

### **Phase 2**
- User authentication (JWT tokens)
- Database integration (PostgreSQL)
- Historical data storage
- User preferences and settings
- Export reports (PDF, CSV)

### **Phase 3**
- Advanced ML models for health predictions
- Predictive analytics
- Wearable device integration (Apple Watch, Fitbit)
- Real-time push notifications
- Mobile app (React Native)

### **Phase 4**
- Multi-user support
- Doctor collaboration features
- Appointment scheduling
- Medical records integration
- Telemedicine integration

### **Phase 5**
- IoT device integration (blood pressure monitors, fitness trackers)
- Cloud deployment (AWS, Azure, Google Cloud)
- Microservices architecture
- Real-time data synchronization
- Advanced security (OAuth 2.0, biometric auth)

---

## 🧪 Testing

### **Frontend Testing**
```bash
# Open browser console (F12) and check:
App.getStatus()  # View app status
Dashboard.getVitals()  # Get current vitals
Dashboard.getScore()  # Get health score
```

### **Backend Testing**
```bash
# Test individual endpoints
curl http://localhost:5000/api/health
curl http://localhost:5000/api/vitals
curl http://localhost:5000/api/recommendations
curl http://localhost:5000/api/docs
```

---

## 📝 Code Examples

### **Update Health Score**
```javascript
Dashboard.updateHealthScore();
```

### **Start Live Monitoring**
```javascript
Dashboard.toggleMonitoring();
```

### **Generate Recommendations**
```javascript
const vitals = Dashboard.getVitals();
const score = Dashboard.getScore();
const recommendations = mockData.generateRecommendations(vitals, score);
```

### **Fetch from Backend API**
```javascript
fetch('http://localhost:5000/api/health')
    .then(response => response.json())
    .then(data => console.log(data.data));
```

---

## 📚 Documentation

### **Module Documentation**

#### **Dashboard Module** (`dashboard.js`)
Manages health score display, progress ring animation, and overall dashboard state.

#### **Vitals Monitor Module** (`vitals-monitor.js`)
Handles real-time vital signs updates and displays with status indicators.

#### **Charts Module** (`charts.js`)
Initializes and manages all Chart.js visualizations.

#### **Recommendations Module** (`recommendations.js`)
Generates and displays AI-powered health recommendations.

#### **Utils Module** (`utils.js`)
Provides common utility functions (formatting, animations, etc.).

#### **Mock Data Module** (`mock-data.js`)
Generates realistic health data and calculations.

---

## 🐛 Troubleshooting

### **Charts Not Displaying**
- Ensure Chart.js CDN link is working
- Check browser console for errors
- Clear browser cache and reload

### **Data Not Updating**
- Verify JavaScript is enabled
- Check console for errors
- Ensure mock-data.js is loaded

### **Backend Connection Issues**
- Verify Flask server is running
- Check CORS settings
- Ensure correct API endpoint URLs
- Check browser network tab

### **Styling Issues**
- Clear CSS cache
- Check CSS file is loading
- Verify color values in CSS variables
- Test in different browsers

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Health Monitor Pro Development Team**
- Built with ❤️ for optimal health management
- Professional portfolio project
- Educational demonstration

---

## 🤝 Contributing

Contributions are welcome! Please feel free to:
1. Fork the repository
2. Create a feature branch
3. Make your improvements
4. Submit a pull request

---

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing documentation
- Review code comments
- Test in multiple browsers

---

## 🎯 Learning Outcomes

By studying this project, you'll learn:

✅ **Frontend Development**
- HTML5 semantic structure
- Advanced CSS3 (gradients, animations, flexbox, grid)
- Vanilla JavaScript (ES6+, DOM manipulation, async operations)
- Chart.js for data visualization
- Responsive design patterns

✅ **Backend Development**
- Flask web framework
- REST API design
- CORS handling
- Error handling
- Configuration management

✅ **Full-Stack Integration**
- Client-server communication
- Data flow management
- Mock data generation
- Performance optimization

✅ **Professional Practices**
- Code organization and modularity
- Documentation best practices
- Git workflows
- Project structure
- Security considerations

---

## 🎓 Perfect For

- **College Projects** - Demonstrates full-stack web development skills
- **Portfolio Projects** - Showcases UI/UX design and coding abilities
- **Learning Purpose** - Clean, well-commented code for educational use
- **Startup MVP** - Quick prototype for health monitoring application
- **Interview Preparation** - Real-world application development

---

**Thank you for using Health Monitor Pro! 🏥❤️**

```
╔════════════════════════════════════════════════════════════════╗
║                    Keep monitoring, stay healthy!              ║
╚════════════════════════════════════════════════════════════════╝
```
