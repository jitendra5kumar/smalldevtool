module.exports = {
  apps: [
    {
      name: "tools-api",
      script: "dist/index.js",
      instances: "max",
      exec_mode: "cluster",
      env: {
        NODE_ENV: "production",
        PORT: 8082
      }
    }
  ]
};
