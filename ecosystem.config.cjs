// pm2 process definition for the self-hosted server.
// First-time setup on the server:  pm2 start ecosystem.config.cjs && pm2 save && pm2 startup
module.exports = {
  apps: [
    {
      name: "cheesidibbl",
      script: "node_modules/next/dist/bin/next",
      args: "start --port 3000",
      env: { NODE_ENV: "production" },
      max_memory_restart: "600M",
    },
  ],
};
