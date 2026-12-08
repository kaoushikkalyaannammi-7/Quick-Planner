import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [showForm, setShowForm] = useState(false)
  const [tasks, setTasks] = useState([])

  const [task, setTask] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [priority, setPriority] = useState('medium')

  const [beachImage, setBeachImage] = useState('')


  /* =========================================
     BEACH IMAGE
     Random image once every hour
     ========================================= */

  useEffect(() => {
    const beachImages = [
      '/beach1.jpg',
      '/beach2.jpg',
      '/beach3.jpg',
      '/beach4.jpg',
      '/beach5.jpg',
      '/beach6.jpg',
      '/beach7.jpg',
    ]

    const updateBeachImage = async () => {
      const now = new Date()

      const hourKey =
        `${now.getFullYear()}-` +
        `${now.getMonth()}-` +
        `${now.getDate()}-` +
        `${now.getHours()}`

      const result =
        await chrome.storage.local.get('beachHour')

      /* Keep the same image during this hour */

      if (
        result.beachHour &&
        result.beachHour.key === hourKey
      ) {
        setBeachImage(result.beachHour.image)
        return
      }

      /* Pick random image */

      const randomIndex =
        Math.floor(
          Math.random() * beachImages.length
        )

      const selectedImage =
        beachImages[randomIndex]

      /* Save selected image */

      await chrome.storage.local.set({
        beachHour: {
          key: hourKey,
          image: selectedImage,
        },
      })

      setBeachImage(selectedImage)
    }

    updateBeachImage()

    /* Check every minute for hour change */

    const interval = setInterval(
      updateBeachImage,
      60 * 1000
    )

    return () => clearInterval(interval)

  }, [])


  /* =========================================
     LOAD TASKS
     ========================================= */

  useEffect(() => {
    loadTasks()
  }, [])


  const loadTasks = async () => {
    const result =
      await chrome.storage.local.get('tasks')

    setTasks(result.tasks || [])
  }


  /* =========================================
     SCHEDULE TASK
     ========================================= */

  const scheduleTask = async () => {

    if (!task || !date || !time) {
      alert(
        'Please enter task, date and time.'
      )

      return
    }


    const scheduledTime =
      new Date(
        `${date}T${time}`
      ).getTime()


    if (scheduledTime <= Date.now()) {
      alert(
        'Please choose a future date and time.'
      )

      return
    }


    const taskId =
      crypto.randomUUID()


    const newTask = {
      id: taskId,

      title: task,

      date,

      time,

      scheduledTime,

      priority,

      completed: false,
    }


    const updatedTasks = [
      ...tasks,
      newTask,
    ]


    await chrome.storage.local.set({
      tasks: updatedTasks,
    })


    await chrome.alarms.create(
      `task-${taskId}`,
      {
        when: scheduledTime,
      }
    )


    setTasks(updatedTasks)


    /* Reset form */

    setTask('')
    setDate('')
    setTime('')
    setPriority('medium')

    setShowForm(false)
  }


  /* =========================================
     DELETE TASK
     ========================================= */

  const deleteTask = async (taskId) => {

    const updatedTasks =
      tasks.filter(
        (task) => task.id !== taskId
      )


    await chrome.storage.local.set({
      tasks: updatedTasks,
    })


    await chrome.alarms.clear(
      `task-${taskId}`
    )


    setTasks(updatedTasks)
  }


  /* =========================================
     COMPLETE TASK
     ========================================= */

  const toggleComplete = async (taskId) => {

    const updatedTasks =
      tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              completed:
                !task.completed,
            }
          : task
      )


    await chrome.storage.local.set({
      tasks: updatedTasks,
    })


    setTasks(updatedTasks)
  }


  /* =========================================
     SORT TASKS
     ========================================= */

  const sortedTasks =
    [...tasks].sort(
      (a, b) =>
        a.scheduledTime -
        b.scheduledTime
    )


  /* =========================================
     FORMAT DATE
     ========================================= */

  const formatDate = (dateString) => {

    const date =
      new Date(
        `${dateString}T00:00:00`
      )


    return date.toLocaleDateString(
      'en-IN',
      {
        day: 'numeric',
        month: 'short',
      }
    )
  }


  /* =========================================
     FORMAT TIME
     ========================================= */

  const formatTime = (timeString) => {

    const [hours, minutes] =
      timeString.split(':')


    const date = new Date()

    date.setHours(
      Number(hours),
      Number(minutes)
    )


    return date.toLocaleTimeString(
      'en-IN',
      {
        hour: 'numeric',
        minute: '2-digit',
      }
    )
  }


  /* =========================================
     DAY GROUP
     ========================================= */

  const getDayGroup = (
    scheduledTime
  ) => {

    const taskDate =
      new Date(scheduledTime)


    const today = new Date()

    today.setHours(
      0,
      0,
      0,
      0
    )


    const tomorrow =
      new Date(today)

    tomorrow.setDate(
      tomorrow.getDate() + 1
    )


    const taskDay =
      new Date(taskDate)

    taskDay.setHours(
      0,
      0,
      0,
      0
    )


    if (
      taskDay.getTime() ===
      today.getTime()
    ) {
      return 'Today'
    }


    if (
      taskDay.getTime() ===
      tomorrow.getTime()
    ) {
      return 'Tomorrow'
    }


    return 'Upcoming'
  }


  /* =========================================
     GROUP TASKS
     ========================================= */

  const groupedTasks = {
    Today: [],
    Tomorrow: [],
    Upcoming: [],
  }


  sortedTasks.forEach((task) => {

    const group =
      getDayGroup(
        task.scheduledTime
      )

    groupedTasks[group].push(task)
  })


  /* =========================================
     STATISTICS
     ========================================= */

  const completedCount =
    tasks.filter(
      (task) => task.completed
    ).length


  const highPriorityCount =
    tasks.filter(
      (task) =>
        task.priority === 'high' &&
        !task.completed
    ).length


  /* =========================================
     UI
     ========================================= */

  return (
    <div className="app">

      {/* =====================================
          LEFT: PLANNER
          ===================================== */}

      <div className="planner-panel">

        {/* HEADER */}

        <header className="header">

          <div>
            <h1>
              ⚡ Quick Planner
            </h1>

            <p>
              Plan it. Forget it. Get reminded.
            </p>
          </div>


          <button
            className="add-button"
            onClick={() =>
              setShowForm(true)
            }
          >
            +
          </button>

        </header>


        {/* =================================
            ADD TASK FORM
            ================================= */}

        {showForm && (

          <div className="form">

            <input
              type="text"
              placeholder="What do you need to do?"
              value={task}
              onChange={(e) =>
                setTask(e.target.value)
              }
              autoFocus
            />


            <div className="datetime">

              <input
                type="date"
                value={date}
                onChange={(e) =>
                  setDate(e.target.value)
                }
              />


              <input
                type="time"
                value={time}
                onChange={(e) =>
                  setTime(e.target.value)
                }
              />

            </div>


            <select
              value={priority}
              onChange={(e) =>
                setPriority(e.target.value)
              }
            >

              <option value="high">
                🔴 High Priority
              </option>

              <option value="medium">
                🟡 Medium Priority
              </option>

              <option value="low">
                🟢 Low Priority
              </option>

            </select>


            <button
              className="schedule-button"
              onClick={scheduleTask}
            >
              Schedule
            </button>


            <button
              className="cancel-button"
              onClick={() =>
                setShowForm(false)
              }
            >
              Cancel
            </button>

          </div>
        )}


        {/* =================================
            TASK LIST
            ================================= */}

        {!showForm && (

          <div className="task-section">

            {sortedTasks.length === 0 ? (

              <div className="empty">

                <div className="empty-icon">
                  📋
                </div>


                <h2>
                  No plans yet
                </h2>


                <p>
                  Click + to schedule something.
                </p>


                <button
                  className="schedule-button"
                  onClick={() =>
                    setShowForm(true)
                  }
                >
                  + Add a task
                </button>

              </div>

            ) : (

              <div className="task-list">

                {Object.entries(
                  groupedTasks
                ).map(
                  ([group, groupTasks]) => {

                    if (
                      groupTasks.length === 0
                    ) {
                      return null
                    }


                    return (

                      <div
                        className="task-group"
                        key={group}
                      >

                        <div className="group-title">

                          <span>
                            {group}
                          </span>


                          <span className="group-count">
                            {groupTasks.length}
                          </span>

                        </div>


                        {groupTasks.map(
                          (task) => (

                            <div
                              className={`task-card ${
                                task.completed
                                  ? 'completed'
                                  : ''
                              }`}
                              key={task.id}
                            >

                              <button
                                className="checkbox"
                                onClick={() =>
                                  toggleComplete(
                                    task.id
                                  )
                                }
                              >
                                {
                                  task.completed
                                    ? '✓'
                                    : ''
                                }
                              </button>


                              <div className="task-content">

                                <div className="task-title">
                                  {task.title}
                                </div>


                                <div className="task-info">

                                  <span>
                                    📅{' '}
                                    {formatDate(
                                      task.date
                                    )}
                                  </span>


                                  <span>
                                    ⏰{' '}
                                    {formatTime(
                                      task.time
                                    )}
                                  </span>

                                </div>


                                <div
                                  className={`priority ${task.priority}`}
                                >

                                  {task.priority ===
                                    'high' &&
                                    '🔴 HIGH'}

                                  {task.priority ===
                                    'medium' &&
                                    '🟡 MEDIUM'}

                                  {task.priority ===
                                    'low' &&
                                    '🟢 LOW'}

                                </div>

                              </div>


                              <button
                                className="delete-button"
                                onClick={() =>
                                  deleteTask(
                                    task.id
                                  )
                                }
                              >
                                ×
                              </button>

                            </div>

                          )
                        )}

                      </div>

                    )
                  }
                )}

              </div>

            )}

          </div>
        )}

      </div>


      {/* =====================================
          RIGHT: BEACH
          ===================================== */}

      <div className="beach-panel">

        {/* IMAGE */}

        <div className="beach-image-container">

          {beachImage && (

            <img
              src={beachImage}
              alt="Beach"
              className="beach-image"
            />

          )}

        </div>


        {/* BEACH INFORMATION */}

        <div className="beach-info">

          <div className="beach-icon">
            🌊
          </div>


          <h2>
            Plan your day.
          </h2>


          <p>
            Make time for the things
            that matter.
          </p>


          {/* STATS */}

          <div className="beach-stats">

            <div>
              <strong>
                {tasks.length}
              </strong>

              <span>
                Tasks
              </span>
            </div>


            <div>
              <strong>
                {completedCount}
              </strong>

              <span>
                Done
              </span>
            </div>


            <div>
              <strong>
                {highPriorityCount}
              </strong>

              <span>
                High
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default App