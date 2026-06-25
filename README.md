# Task Scheduler with Real-Time Notifications

A backend service that allows users to create and schedule tasks. When the scheduled time arrives, the system automatically sends a real-time notification to the user without requiring a page refresh.

## Features
- Create, read, update, and delete tasks
- Schedule tasks for a specific date and time
- Real-time notifications using Socket.io
- Auto-updates task status to "completed" after triggering
- Simple dashboard to manage tasks

## Tech Stack
- Node.js
- Express.js
- MongoDB (Atlas)
- Mongoose
- Socket.io (real-time notifications)
- node-cron (task scheduling)

## Setup Instructions
1. Clone this repository
2. Run `npm install` to install dependencies
3. Create a `.env` file in the root directory with: