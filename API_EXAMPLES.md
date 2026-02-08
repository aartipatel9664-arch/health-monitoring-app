# 🔗 API Examples & Integration Guide

## REST API Documentation

This guide shows how to use the Health Monitoring Dashboard API with real examples.

---

## 🚀 Getting Started

### Base URL
```
Local: http://localhost:5000
Production: https://your-domain.com
```

### Response Format (JSON)
```json
{
  "status": "success|error",
  "data": {...},
  "message": "optional message"
}
```

---

## 📡 Endpoints

### 1. Get Health Status
**Get complete health status with vitals and score**

```bash
curl http://localhost:5000/api/health
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "vitals": {
      "heartRate": 72,
      "sbp": 118,
      "dbp": 76,
      "bloodOxygen": 98,
      "temperature": 37.1,
      "timestamp": "2026-02-08T10:30:00Z"
    },
    "healthScore": 85,
    "timestamp": "2026-02-08T10:30:00Z"
  }
}
```

**JavaScript Example:**
```javascript
async function getHealthStatus() {
  try {
    const response = await fetch('http://localhost:5000/api/health');
    const data = await response.json();
    
    if (data.status === 'success') {
      console.log('Health Score:', data.data.healthScore);
      console.log('Heart Rate:', data.data.vitals.heartRate);
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

getHealthStatus();
```

**Python Example:**
```python
import requests

response = requests.get('http://localhost:5000/api/health')
data = response.json()

if response.status_code == 200:
    print(f"Health Score: {data['data']['healthScore']}")
    print(f"Heart Rate: {data['data']['vitals']['heartRate']} bpm")
```

---

### 2. Get Current Vitals
**Get only current vital signs**

```bash
curl http://localhost:5000/api/vitals
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "heartRate": 75,
    "sbp": 120,
    "dbp": 80,
    "bloodOxygen": 97,
    "temperature": 37.0,
    "timestamp": "2026-02-08T10:30:00Z"
  }
}
```

**JavaScript Example:**
```javascript
fetch('http://localhost:5000/api/vitals')
  .then(res => res.json())
  .then(data => {
    console.table(data.data);  // Pretty print vitals
  });
```

---

### 3. Get Vital Signs History
**Get historical vital signs data**

```bash
# Get last 12 hours (default)
curl http://localhost:5000/api/vitals/history

# Get last 24 hours
curl http://localhost:5000/api/vitals/history?hours=24

# Get last 7 days
curl http://localhost:5000/api/vitals/history?hours=168
```

**Response:**
```json
{
  "status": "success",
  "data": [
    {
      "heartRate": 72,
      "sbp": 118,
      "dbp": 76,
      "bloodOxygen": 98,
      "temperature": 37.1,
      "timestamp": "2026-02-08T00:00:00Z"
    },
    {...more data points...}
  ]
}
```

**JavaScript Example:**
```javascript
async function getVitalsHistory(hours = 24) {
  const response = await fetch(
    `http://localhost:5000/api/vitals/history?hours=${hours}`
  );
  const data = await response.json();
  
  // Use for chart
  return data.data.map(v => ({
    time: new Date(v.timestamp).toLocaleTimeString(),
    heartRate: v.heartRate,
    o2: v.bloodOxygen
  }));
}
```

---

### 4. Get AI Recommendations
**Get personalized health recommendations**

```bash
curl http://localhost:5000/api/recommendations
```

**Response:**
```json
{
  "status": "success",
  "data": [
    {
      "icon": "❤️",
      "title": "Heart Rate Elevated",
      "text": "Try relaxation exercises to bring heart rate down",
      "priority": "medium"
    },
    {
      "icon": "✅",
      "title": "Excellent Health",
      "text": "Keep up your current lifestyle!",
      "priority": "low"
    }
  ]
}
```

**JavaScript Example:**
```javascript
async function displayRecommendations() {
  const response = await fetch('http://localhost:5000/api/recommendations');
  const data = await response.json();
  
  data.data.forEach(rec => {
    console.log(`${rec.icon} ${rec.title} [${rec.priority}]`);
    console.log(`   ${rec.text}`);
  });
}
```

---

### 5. Get Weekly Analytics
**Get weekly health score trends**

```bash
curl http://localhost:5000/api/analytics/weekly
```

**Response:**
```json
{
  "status": "success",
  "data": [
    {"day": "Monday", "score": 82},
    {"day": "Tuesday", "score": 85},
    {"day": "Wednesday", "score": 78},
    {"day": "Thursday", "score": 88},
    {"day": "Friday", "score": 90},
    {"day": "Saturday", "score": 92},
    {"day": "Sunday", "score": 89}
  ]
}
```

**JavaScript Example:**
```javascript
// Use with Chart.js
async function createWeeklyChart() {
  const response = await fetch('http://localhost:5000/api/analytics/weekly');
  const data = await response.json();
  
  const ctx = document.getElementById('myChart').getContext('2d');
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.data.map(d => d.day),
      datasets: [{
        label: 'Health Score',
        data: data.data.map(d => d.score)
      }]
    }
  });
}
```

---

### 6. Get Compression Metrics
**Get medical data compression information**

```bash
curl http://localhost:5000/api/compression/metrics
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "originalSize": 2621440,
    "compressedSize": 865280,
    "compressionRatio": 66,
    "savedSpace": 1756160
  }
}
```

**JavaScript Example:**
```javascript
function formatBytes(bytes) {
  return (bytes / 1024 / 1024).toFixed(2) + ' MB';
}

fetch('http://localhost:5000/api/compression/metrics')
  .then(r => r.json())
  .then(data => {
    console.log('Original:', formatBytes(data.data.originalSize));
    console.log('Compressed:', formatBytes(data.data.compressedSize));
    console.log('Saved:', data.data.compressionRatio + '%');
  });
```

---

### 7. Get Performance Metrics
**Get system performance statistics**

```bash
curl http://localhost:5000/api/performance/metrics
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "apiResponseTime": 127.45,
    "processingSpeed": 895.23,
    "cacheHitRate": 92.5,
    "uptime": 99.97
  }
}
```

**Response Time Analysis:**
```javascript
fetch('http://localhost:5000/api/performance/metrics')
  .then(r => r.json())
  .then(data => {
    const perf = data.data;
    
    if (perf.apiResponseTime > 200) {
      console.warn('Slow API response!');
    }
    
    if (perf.cacheHitRate < 80) {
      console.warn('Low cache hit rate - optimize caching');
    }
  });
```

---

### 8. Get Cost Analysis
**Get cost breakdown data**

```bash
curl http://localhost:5000/api/cost/analysis
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "cloudStorage": 12.50,
    "processingPower": 18.75,
    "bandwidth": 3.85,
    "monthlyTotal": 35.10
  }
}
```

**JavaScript Example:**
```javascript
fetch('http://localhost:5000/api/cost/analysis')
  .then(r => r.json())
  .then(data => {
    const costs = data.data;
    const total = costs.monthlyTotal;
    
    console.log(`Storage: $${costs.cloudStorage}`);
    console.log(`Processing: $${costs.processingPower}`);
    console.log(`Bandwidth: $${costs.bandwidth}`);
    console.log(`---`);
    console.log(`Total: $${total}`);
  });
```

---

### 9. API Documentation
**Get comprehensive API docs**

```bash
curl http://localhost:5000/api/docs
```

**Response:**
```json
{
  "title": "Health Monitoring Dashboard API",
  "version": "1.0.0",
  "description": "RESTful API for health data management",
  "endpoints": [...]
}
```

---

### 10. Health Check
**Check server status**

```bash
curl http://localhost:5000/health
```

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2026-02-08T10:30:00Z"
}
```

---

## 🔄 Integration Examples

### Frontend to Backend Integration

**Update Frontend to Use API:**

```javascript
// Replace mockData.generateVitals() with API call
async function getVitals() {
  const response = await fetch('http://localhost:5000/api/health');
  const data = await response.json();
  return data.data.vitals;
}

// Update dashboard
async function updateDashboard() {
  const vitals = await getVitals();
  VitalsMonitor.updateVitals(vitals);
}
```

### Real-time Updates with Polling

```javascript
// Poll API every 3 seconds
setInterval(async () => {
  try {
    const response = await fetch('http://localhost:5000/api/health');
    const data = await response.json();
    
    if (data.status === 'success') {
      updateUI(data.data);
    }
  } catch (error) {
    console.error('API Error:', error);
  }
}, 3000);
```

### Error Handling

```javascript
async function fetchHealthData() {
  try {
    const response = await fetch('http://localhost:5000/api/health');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.status === 'error') {
      throw new Error(data.message);
    }
    
    return data.data;
    
  } catch (error) {
    console.error('Error:', error);
    showErrorNotification('Failed to load health data');
  }
}
```

---

## 🔐 Security Notes

### CORS Headers
```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

### Rate Limiting (to implement)
```
Limit: 100 requests per minute per IP
Header: X-RateLimit-Remaining: 99
```

### Authentication (future)
```
Authorization: Bearer <token>
```

---

## 📊 Testing with Tools

### Using Postman
1. Create new request
2. Method: GET
3. URL: http://localhost:5000/api/health
4. Send

### Using Insomnia
1. Create request
2. Paste endpoint URL
3. Click Send

### Using curl (already shown above)

### Using Python requests
```python
import requests

# Get data
response = requests.get('http://localhost:5000/api/health')
print(response.json())

# Post data (future)
data = {'vitals': {...}}
response = requests.post('http://localhost:5000/api/vitals', json=data)
```

---

## 📈 Best Practices

1. **Cache Responses**
   ```javascript
   const cache = new Map();
   
   async function getCachedData(url) {
     if (cache.has(url)) return cache.get(url);
     const data = await fetch(url).then(r => r.json());
     cache.set(url, data);
     return data;
   }
   ```

2. **Handle Errors Gracefully**
   ```javascript
   try {
     // API call
   } catch (error) {
     // Show user-friendly message
     console.error(error);
   }
   ```

3. **Use Async/Await**
   ```javascript
   async function main() {
     const data = await fetch(url).then(r => r.json());
     // Use data
   }
   ```

4. **Timeout Handling**
   ```javascript
   const timeout = new Promise((_, reject) =>
     setTimeout(() => reject('Timeout'), 5000)
   );
   
   Promise.race([fetch(url), timeout])
   ```

---

## 🚀 Deployment API URLs

### Development
```
http://localhost:5000/api/
```

### Production (Heroku)
```
https://your-app-name.herokuapp.com/api/
```

### Production (AWS)
```
https://api.yourdomain.com/api/
```

---

**For more information, see README.md and FEATURES.md**
