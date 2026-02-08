"""
API Routes Module for Health Monitoring Dashboard
Handles all API endpoints for health data operations
"""

from flask import Blueprint, jsonify, request
from datetime import datetime, timedelta
import random

# Create blueprint
api_bp = Blueprint('api', __name__, url_prefix='/api')


class HealthDataGenerator:
    """Generates realistic health data for testing"""
    
    @staticmethod
    def generate_vitals():
        """Generate random vital signs within realistic ranges"""
        return {
            'heartRate': random.randint(60, 100),
            'sbp': random.randint(100, 140),
            'dbp': random.randint(60, 90),
            'bloodOxygen': random.randint(95, 100),
            'temperature': round(random.uniform(36.5, 37.5), 1),
            'timestamp': datetime.now().isoformat()
        }
    
    @staticmethod
    def calculate_health_score(vitals):
        """Calculate health score based on vitals (0-100)"""
        score = 100
        
        # Heart rate scoring
        if vitals['heartRate'] < 60 or vitals['heartRate'] > 100:
            score -= 10
        
        # Blood pressure scoring
        bp_score = abs(vitals['sbp'] - 120) + abs(vitals['dbp'] - 80)
        score -= min(20, bp_score / 2)
        
        # Blood oxygen scoring
        if vitals['bloodOxygen'] < 95:
            score -= 25
        if vitals['bloodOxygen'] < 90:
            score -= 50
        
        # Temperature scoring
        temp_diff = abs(vitals['temperature'] - 37)
        score -= min(15, temp_diff * 10)
        
        return max(0, min(100, round(score)))


@api_bp.route('/health', methods=['GET'])
def get_health_status():
    """Get current health status"""
    try:
        vitals = HealthDataGenerator.generate_vitals()
        health_score = HealthDataGenerator.calculate_health_score(vitals)
        
        return jsonify({
            'status': 'success',
            'data': {
                'vitals': vitals,
                'healthScore': health_score,
                'timestamp': datetime.now().isoformat()
            }
        }), 200
    
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500


@api_bp.route('/vitals', methods=['GET'])
def get_vitals():
    """Get current vital signs"""
    try:
        vitals = HealthDataGenerator.generate_vitals()
        
        return jsonify({
            'status': 'success',
            'data': vitals
        }), 200
    
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500


@api_bp.route('/vitals/history', methods=['GET'])
def get_vitals_history():
    """Get historical vital signs data"""
    try:
        hours = request.args.get('hours', 12, type=int)
        
        # Generate historical data
        history = []
        now = datetime.now()
        
        for i in range(hours, 0, -1):
            time = now - timedelta(hours=i)
            vitals = HealthDataGenerator.generate_vitals()
            vitals['timestamp'] = time.isoformat()
            history.append(vitals)
        
        return jsonify({
            'status': 'success',
            'data': history
        }), 200
    
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500


@api_bp.route('/recommendations', methods=['GET'])
def get_recommendations():
    """Get AI-powered health recommendations"""
    try:
        vitals = HealthDataGenerator.generate_vitals()
        health_score = HealthDataGenerator.calculate_health_score(vitals)
        
        recommendations = []
        
        # Heart rate based recommendations
        if vitals['heartRate'] > 100:
            recommendations.append({
                'icon': '❤️',
                'title': 'High Heart Rate',
                'text': 'Your heart rate is elevated. Try relaxing exercises.',
                'priority': 'medium'
            })
        
        # Blood pressure based recommendations
        if vitals['sbp'] > 140 or vitals['dbp'] > 90:
            recommendations.append({
                'icon': '🩸',
                'title': 'High Blood Pressure',
                'text': 'Consider reducing salt intake and increasing activity.',
                'priority': 'high'
            })
        
        # Blood oxygen based recommendations
        if vitals['bloodOxygen'] < 95:
            recommendations.append({
                'icon': '🫁',
                'title': 'Low Blood Oxygen',
                'text': 'Spend time outdoors and do deep breathing exercises.',
                'priority': 'high'
            })
        
        # General recommendations
        if health_score >= 85:
            recommendations.append({
                'icon': '✅',
                'title': 'Excellent Health',
                'text': 'Keep up your current lifestyle!',
                'priority': 'low'
            })
        elif health_score < 55:
            recommendations.append({
                'icon': '⚠️',
                'title': 'Health Attention Required',
                'text': 'Schedule a check-up with your healthcare provider.',
                'priority': 'high'
            })
        
        if len(recommendations) < 4:
            recommendations.append({
                'icon': '🏃',
                'title': 'Stay Active',
                'text': 'Aim for 150 minutes of moderate exercise per week.',
                'priority': 'low'
            })
        
        return jsonify({
            'status': 'success',
            'data': recommendations[:4]
        }), 200
    
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500


@api_bp.route('/analytics/weekly', methods=['GET'])
def get_weekly_analytics():
    """Get weekly health analytics"""
    try:
        days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
        data = []
        
        for day in days:
            data.append({
                'day': day,
                'score': random.randint(70, 95)
            })
        
        return jsonify({
            'status': 'success',
            'data': data
        }), 200
    
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500


@api_bp.route('/compression/metrics', methods=['GET'])
def get_compression_metrics():
    """Get medical data compression metrics"""
    try:
        original_size = 2.5 * 1024 * 1024  # 2.5 MB
        compressed_size = 845 * 1024  # 845 KB
        
        return jsonify({
            'status': 'success',
            'data': {
                'originalSize': original_size,
                'compressedSize': compressed_size,
                'compressionRatio': 66,
                'savedSpace': original_size - compressed_size
            }
        }), 200
    
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500


@api_bp.route('/performance/metrics', methods=['GET'])
def get_performance_metrics():
    """Get system performance metrics"""
    try:
        return jsonify({
            'status': 'success',
            'data': {
                'apiResponseTime': round(random.uniform(100, 150), 2),
                'processingSpeed': round(random.uniform(850, 950), 2),
                'cacheHitRate': round(random.uniform(90, 95), 1),
                'uptime': 99.97
            }
        }), 200
    
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500


@api_bp.route('/cost/analysis', methods=['GET'])
def get_cost_analysis():
    """Get cost analysis data"""
    try:
        return jsonify({
            'status': 'success',
            'data': {
                'cloudStorage': 12.50,
                'processingPower': 18.75,
                'bandwidth': 3.85,
                'monthlyTotal': 35.10
            }
        }), 200
    
    except Exception as e:
        return jsonify({
            'status': 'error',
            'message': str(e)
        }), 500


@api_bp.route('/status', methods=['GET'])
def get_status():
    """Get API status"""
    return jsonify({
        'status': 'success',
        'message': 'Health Monitoring Dashboard API is running',
        'version': '1.0.0',
        'timestamp': datetime.now().isoformat()
    }), 200


@api_bp.errorhandler(404)
def not_found(error):
    """Handle 404 errors"""
    return jsonify({
        'status': 'error',
        'message': 'Endpoint not found'
    }), 404


@api_bp.errorhandler(500)
def internal_error(error):
    """Handle 500 errors"""
    return jsonify({
        'status': 'error',
        'message': 'Internal server error'
    }), 500
