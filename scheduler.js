const cron = require('node-cron');
const Task = require('./models/Task');

const startScheduler = (io) => {
  // Runs every minute to check for pending tasks
  cron.schedule('* * * * *', async () => {
    console.log('Checking for pending tasks...');

    const now = new Date();
    const fiveMinutesAgo = new Date(now - 5 * 60 * 1000);

    try {
      // Find tasks that are pending and scheduled time has passed
      const dueTasks = await Task.find({
        status: 'pending',
        scheduledTime: { $gte: fiveMinutesAgo, $lte: now }
      });

      for (const task of dueTasks) {
        // Send real-time notification to all connected users
        io.emit('taskNotification', {
          message: `Task "${task.title}" is due now!`,
          task: task
        });

        // Mark task as completed so it doesn't trigger again
        task.status = 'completed';
        await task.save();

        console.log(`Notification sent for task: ${task.title}`);
      }
    } catch (err) {
      console.error('Scheduler error:', err);
    }
  });
};

module.exports = startScheduler;