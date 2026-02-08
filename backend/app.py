"""
Health Monitoring Dashboard Backend
Flask Application Entry Point

This backend provides REST API endpoints for the Health Monitoring Dashboard frontend,
handling health data operations, analytics, and recommendations.

Usage:
    python app.py

Environment Variables:
    FLASK_ENV: development/testing/production (default: development)
    FLASK_DEBUG: 0/1 (default: 0 in production)
    SECRET_KEY: Flask secret key (default: dev-secret-key)
"""

from flask import Flask, jsonify, render_template, send_from_directory
from flask_cors import CORS
import os
import logging
from datetime import datetime

# Import configuration
from config import get_config

# Import API routes
from api.routes import api_bp


def create_app(config_name=None):
    """
    Application factory function
    
    Args:
        config_name (str): Configuration name (development/testing/production)
        
    Returns:
        Flask: Configured Flask application instance
    """
    
    # Create Flask app
    app = Flask(__name__)
    
    # Load configuration
    config = get_config(config_name)
    app.config.from_object(config)
    
    # Enable CORS
    CORS(app, resources={
        r'/api/*': {
            'origins': '*',
            'methods': ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
            'allow_headers': ['Content-Type', 'Authorization']
        }
    })
    
    # Setup logging
    setup_logging(app)
    
    # Register blueprints
    app.register_blueprint(api_bp)
    
    # Register error handlers
    register_error_handlers(app)
    
    # Register routes
    register_routes(app)
    
    # Log startup information
    app.logger.info(f'🏥 Health Monitor Pro Backend v1.0.0')
    app.logger.info(f'Environment: {app.config.get("DEBUG", False)}')
    app.logger.info(f'Debug Mode: {app.debug}')
    
    return app


def register_routes(app):
    """Register application routes"""
    
    @app.route('/')
    def index():
        """Welcome route"""
        return jsonify({
            'message': 'Health Monitoring Dashboard API',
            'version': '1.0.0',
            'status': 'running',
            'timestamp': datetime.now().isoformat(),
            'endpoints': {
                'health': '/api/health',
                'vitals': '/api/vitals',
                'vitals_history': '/api/vitals/history',
                'recommendations': '/api/recommendations',
                'weekly_analytics': '/api/analytics/weekly',
                'compression_metrics': '/api/compression/metrics',
                'performance_metrics': '/api/performance/metrics',
                'cost_analysis': '/api/cost/analysis',
                'status': '/api/status'
            }
        }), 200
    
    @app.route('/health')
    def health_check():
        """Health check endpoint"""
        return jsonify({
            'status': 'healthy',
            'timestamp': datetime.now().isoformat()
        }), 200
    
    @app.route('/api/docs')
    def api_docs():
        """API documentation"""
        return jsonify({
            'title': 'Health Monitoring Dashboard API',
            'version': '1.0.0',
            'description': 'RESTful API for health data management and analytics',
            'baseUrl': '/api',
            'endpoints': [
                {
                    'path': '/health',
                    'method': 'GET',
                    'description': 'Get current health status with vitals and score'
                },
                {
                    'path': '/vitals',
                    'method': 'GET',
                    'description': 'Get current vital signs'
                },
                {
                    'path': '/vitals/history',
                    'method': 'GET',
                    'parameters': [
                        {
                            'name': 'hours',
                            'type': 'integer',
                            'description': 'Number of hours of history to retrieve (default: 12)'
                        }
                    ],
                    'description': 'Get historical vital signs data'
                },
                {
                    'path': '/recommendations',
                    'method': 'GET',
                    'description': 'Get AI-powered health recommendations'
                },
                {
                    'path': '/analytics/weekly',
                    'method': 'GET',
                    'description': 'Get weekly health analytics'
                },
                {
                    'path': '/compression/metrics',
                    'method': 'GET',
                    'description': 'Get medical data compression metrics'
                },
                {
                    'path': '/performance/metrics',
                    'method': 'GET',
                    'description': 'Get system performance metrics'
                },
                {
                    'path': '/cost/analysis',
                    'method': 'GET',
                    'description': 'Get cost analysis data'
                },
                {
                    'path': '/status',
                    'method': 'GET',
                    'description': 'Get API status'
                }
            ]
        }), 200


def register_error_handlers(app):
    """Register error handlers"""
    
    @app.errorhandler(400)
    def bad_request(error):
        return jsonify({
            'status': 'error',
            'message': 'Bad request',
            'error': str(error)
        }), 400
    
    @app.errorhandler(401)
    def unauthorized(error):
        return jsonify({
            'status': 'error',
            'message': 'Unauthorized',
            'error': str(error)
        }), 401
    
    @app.errorhandler(403)
    def forbidden(error):
        return jsonify({
            'status': 'error',
            'message': 'Forbidden',
            'error': str(error)
        }), 403
    
    @app.errorhandler(404)
    def not_found(error):
        return jsonify({
            'status': 'error',
            'message': 'Not found',
            'error': str(error)
        }), 404
    
    @app.errorhandler(500)
    def internal_error(error):
        app.logger.error(f'Internal error: {error}')
        return jsonify({
            'status': 'error',
            'message': 'Internal server error',
            'error': str(error)
        }), 500


def setup_logging(app):
    """Setup application logging"""
    
    log_level = app.config.get('LOG_LEVEL', 'INFO')
    
    # Console handler
    handler = logging.StreamHandler()
    handler.setLevel(getattr(logging, log_level))
    
    # Formatter
    formatter = logging.Formatter(
        '[%(asctime)s] %(levelname)s in %(module)s: %(message)s',
        datefmt='%Y-%m-%d %H:%M:%S'
    )
    handler.setFormatter(formatter)
    
    # Add to app logger
    app.logger.addHandler(handler)
    app.logger.setLevel(getattr(logging, log_level))


def main():
    """Main entry point"""
    
    # LoadConfiguration
    config_name = os.environ.get('FLASK_ENV', 'development')
    
    # Create app
    app = create_app(config_name)
    
    # Get host and port
    host = os.environ.get('FLASK_HOST', '0.0.0.0')
    port = int(os.environ.get('FLASK_PORT', 5000))
    debug = app.config.get('DEBUG', False)
    
    # Print startup info
    print(f'''
╔════════════════════════════════════════════════════════════════╗
║          🏥 Health Monitoring Dashboard Backend               ║
║                    Flask Server Running                        ║
╚════════════════════════════════════════════════════════════════╝

📍 Server: {host}:{port}
🔧 Environment: {config_name}
🐛 Debug: {debug}
📚 API Docs: http://{host}:{port}/api/docs
✨ Status: http://{host}:{port}/health

Press CTRL+C to stop the server.
    ''')
    
    # Run development server
    app.run(
        host=host,
        port=port,
        debug=debug,
        use_reloader=debug,
        use_debugger=debug
    )


if __name__ == '__main__':
    main()
