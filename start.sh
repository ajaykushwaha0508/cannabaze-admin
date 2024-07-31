#!/bin/bash

# Start the PM2 server
pm2 start ecosystem.config.js

# Keep the container running
pm2 logs