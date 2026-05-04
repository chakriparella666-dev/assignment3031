pipeline {
  agent any

  environment {
    FRONTEND_DIR = 'frontend'
    BACKEND_DIR = 'backend'
    COMPOSE_PROJECT_NAME = 'assignment30'
  }

  stages {
    stage('Install Backend') {
      steps {
        dir("${BACKEND_DIR}") {
          bat 'npm install'
        }
      }
    }

    stage('Install Frontend') {
      steps {
        dir("${FRONTEND_DIR}") {
          bat 'npm install'
        }
      }
    }

    stage('Validate') {
      parallel {
        stage('Backend Syntax') {
          steps {
            dir("${BACKEND_DIR}") {
              bat 'npm run lint'
            }
          }
        }
        stage('Frontend Build') {
          steps {
            dir("${FRONTEND_DIR}") {
              bat 'npm run build'
            }
          }
        }
      }
    }

    stage('Docker Build') {
      steps {
        bat 'docker compose build'
      }
    }
  }

  post {
    always {
      bat 'docker compose down || exit /b 0'
    }
  }
}
