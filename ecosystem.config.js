module.exports = {
  apps: [
    {
      name: 'gateway-backend',
      script: 'src/index.js',
      cwd: './gateway-backend',
      env: {
        NODE_ENV: 'development',
        PORT: 3002
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G'
    },
    {
      name: 'frontend',
      script: 'npm',
      args: 'run dev',
      cwd: './frontgithub/recover-flow-metrics-main',
      env: {
        NODE_ENV: 'development'
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G'
    },
    {
      name: 'whatsapp-backend',
      script: 'src/index.js',
      cwd: './whatsapp-backend',
      env: {
        NODE_ENV: 'development',
        PORT: 3001
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G'
    }
  ]
}; 