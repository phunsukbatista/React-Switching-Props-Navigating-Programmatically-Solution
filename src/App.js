import React, { useState, useEffect } from 'react';
import { Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import TaskList from './pages/TaskList';
import About from './pages/About';
import TaskDetail from './pages/TaskDetail';
import TaskEdit from './pages/TaskEdit';
import Header from './components/Header';

function App() {
  const [tasks, setTasks] = useState([]);

  // Fetch tasks from the API when the component mounts
  useEffect(() => {
    fetch('http://localhost:4000/tasks')
      .then(response => response.json())
      .then(data => setTasks(data));
  }, []);

  // Update task and refetch the tasks after saving the changes
  const updateTask = (taskId, updatedTask) => {
    fetch(`http://localhost:4000/tasks/${taskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedTask),
    })
      .then(response => response.json())
      .then(() => {
        // After updating the task, refetch the tasks
        fetch('http://localhost:4000/tasks')
          .then(response => response.json())
          .then(data => setTasks(data));
      });
  };

  return (
    <div className="App">
      <Header />
      <main>
        <Switch>
          <Route exact path="/" component={Home} />
          <Route
            path="/task-list"
            render={() => <TaskList tasks={tasks} />}
          />
          <Route path="/about" component={About} />
          <Route
            path="/task-detail/:taskId"
            render={(props) => <TaskDetail {...props} tasks={tasks} />}
          />
          <Route
            path="/edit-task/:taskId"
            render={(props) => <TaskEdit {...props} updateTask={updateTask} />}
          />
        </Switch>
      </main>
    </div>
  );
}

export default App;
