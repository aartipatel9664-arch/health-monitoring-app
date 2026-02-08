# 🚀 Health Monitoring Dashboard - Setup & Deployment Guide

## Quick Start Guide

### Option 1: Frontend Only (Recommended for Quick Demo)

#### Windows
```cmd
cd health-monitoring-app\frontend
python -m http.server 8000
```

#### macOS/Linux
```bash
cd health-monitoring-app/frontend
python3 -m http.server 8000
```

Then open your browser to: **http://localhost:8000**

---

### Option 2: Full Stack (Frontend + Backend)

#### Step 1: Setup Backend

**Windows:**
```cmd
cd health-monitoring-app\backend

# Create virtual environment
python -m venv venv
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run Flask server
python app.py
```

**macOS/Linux:**
```bash
cd health-monitoring-app/backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run Flask server
python app.py
```

#### Step 2: Setup Frontend

**In a new terminal:**

**Windows:**
```cmd
cd health-monitoring-app\frontend
python -m http.server 8001
```

**macOS/Linux:**
```bash
cd health-monitoring-app/frontend
python3 -m http.server 8001
```

#### Step 3: Access Both
- Frontend: http://localhost:8001
- Backend: http://localhost:5000
- API Docs: http://localhost:5000/api/docs

---

## 📦 Production Deployment

### Deploy Frontend to Netlify

1. **Create Netlify Account** - https://netlify.com

2. **Deploy**
   ```bash
   # Install Netlify CLI
   npm install -g netlify-cli
   
   # Deploy
   netlify deploy --prod --dir=frontend
   ```

### Deploy Backend to Heroku

1. **Create Heroku Account** - https://heroku.com

2. **Install Heroku CLI** - https://devcenter.heroku.com/articles/heroku-cli

3. **Deploy**
   ```bash
   cd backend
   heroku login
   heroku create your-app-name
   git push heroku main
   ```

### Deploy to AWS

1. **EC2 Instance**
   ```bash
   # SSH into instance
   ssh -i key.pem ubuntu@your-instance-ip
   
   # Clone repository
   git clone your-repo
   cd health-monitoring-app
   
   # Run both frontend and backend
   cd backend
   pip install -r requirements.txt
   python app.py &
   
   cd ../frontend
   python -m http.server 80
   ```

2. **S3 + CloudFront** (Frontend)
   ```bash
   # Upload frontend to S3
   aws s3 sync frontend s3://your-bucket-name
   ```

---

## 🔧 Environment Configuration

### Development

**backend/.env**
```
FLASK_ENV=development
FLASK_DEBUG=1
SECRET_KEY=dev-secret-key
```

### Production

**backend/.env**
```
FLASK_ENV=production
FLASK_DEBUG=0
SECRET_KEY=your-secure-random-key
```

Generate secure key:
```python
import secrets
print(secrets.token_hex(32))
```

---

## 📊 Testing

### Frontend Testing

Open browser console (F12):
```javascript
// Check app status
App.getStatus()

// Get current vitals
Dashboard.getVitals()

// Get health score
Dashboard.getScore()

// Update metrics
Dashboard.updateAllMetrics()

// Trigger recommendation refresh
RecommendationsModule.refresh()
```

### Backend Testing

**Using curl:**
```bash
# Health check
curl http://localhost:5000/health

# Get vitals
curl http://localhost:5000/api/vitals

# Get recommendations
curl http://localhost:5000/api/recommendations

# Get all documentation
curl http://localhost:5000/api/docs
```

**Using Python requests:**
```python
import requests

response = requests.get('http://localhost:5000/api/health')
print(response.json())
```

---

## 🐛 Troubleshooting

### Port Already in Use

**Find process using port:**
```bash
# Windows
netstat -ano | findstr :8000

# macOS/Linux
lsof -i :8000
```

**Kill process:**
```bash
# Windows
taskkill /PID <PID> /F

# macOS/Linux
kill -9 <PID>
```

### Virtual Environment Issues

**Recreate venv:**
```bash
# Remove old venv
rm -rf venv  # macOS/Linux
rmdir /s venv  # Windows

# Create new
python -m venv venv

# Activate
venv\Scripts\activate  # Windows
source venv/bin/activate  # macOS/Linux

# Install packages
pip install -r requirements.txt
```

### Module Not Found

**Ensure requirements are installed:**
```bash
pip install -r requirements.txt
pip list  # Verify installation
```

### CORS Issues

**Backend fix (app.py):**
```python
CORS(app, resources={
    r'/api/*': {
        'origins': ['http://localhost:8001', 'https://yourdomain.com'],
        'methods': ['GET', 'POST', 'OPTIONS']
    }
})
```

---

## 📈 Performance Monitoring

### Frontend Performance

```javascript
// Get performance metrics
const perfMetrics = Utils.getPerformanceMetrics();
console.log(perfMetrics);

// Output:
// {
//   pageLoadTime: 1234,
//   domContentLoaded: 567,
//   memoryUsage: { usedJSHeapSize: '2.34 MB', totalJSHeapSize: '5.67 MB' }
// }
```

### Backend Performance

Access performance metrics at: `http://localhost:5000/api/performance/metrics`

---

## 🔒 Security Checklist

- [ ] Change SECRET_KEY in production
- [ ] Enable HTTPS
- [ ] Set secure CORS origins
- [ ] Enable SESSION_COOKIE_SECURE
- [ ] Use environment variables for secrets
- [ ] Validate all input data
- [ ] Add rate limiting
- [ ] Enable CSRF protection
- [ ] Use strong passwords
- [ ] Keep dependencies updated

---

## 📚 Additional Resources

- **Flask Documentation** - https://flask.palletsprojects.com
- **Chart.js** - https://www.chartjs.org
- **MDN Web Docs** - https://developer.mozilla.org
- **HTML/CSS/JavaScript Guide** - https://www.w3schools.com

---

## 🎯 Next Steps

1. ✅ Run the application locally
2. ✅ Explore the code and features
3. ✅ Customize colors and styling
4. ✅ Add your own data
5. ✅ Deploy to production
6. ✅ Monitor performance

---

## 📞 Support

For help and support:
- Check README.md for documentation
- Review code comments
- Test in browser console
- Check backend logs

---

**Happy monitoring! 🏥❤️**
