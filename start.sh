#!/bin/bash

# Start the PM2 server
pm2 start serve --name cannabazeAdmin -- -s build -l 3000

# Keep the container running
pm2 logs