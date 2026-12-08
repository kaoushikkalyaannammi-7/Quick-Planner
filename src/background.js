console.log('🔥 Quick Planner service worker started')


/* =========================================
   ALARM LISTENER
   ========================================= */

chrome.alarms.onAlarm.addListener(async (alarm) => {

  console.log('⏰ Alarm fired:', alarm.name)


  /* Ignore alarms that aren't task alarms */

  if (!alarm.name.startsWith('task-')) {
    return
  }


  const taskId =
    alarm.name.replace('task-', '')


  /* Get saved tasks */

  const result =
    await chrome.storage.local.get('tasks')

  const tasks =
    result.tasks || []


  const task =
    tasks.find(
      (task) => task.id === taskId
    )


  /* Task no longer exists */

  if (!task) {
    console.log(
      '⚠️ Task not found:',
      taskId
    )

    return
  }


  /* =========================================
     SHOW NOTIFICATION
     ========================================= */

  await chrome.notifications.create(
    `notification-${taskId}`,
    {
      type: 'basic',

      iconUrl:
        chrome.runtime.getURL(
          'icons/icon128.png'
        ),

      title:
        '⚡ Quick Planner',

      message:
        `⏰ ${task.title}`,

      priority: 2,

      requireInteraction: true,
    }
  )


  console.log(
    '🔔 Notification shown for:',
    task.title
  )
})