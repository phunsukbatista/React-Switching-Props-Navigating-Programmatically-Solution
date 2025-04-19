import React from 'react';
import { Link } from 'react-router-dom';

function TaskList({ tasks }) {
    return (
        <div>
            <h1>Task List</h1>
            <ul>
                {tasks.map(task => (
                    <li key={task.id}>
                        <Link to={{ pathname: `/task-detail/${task.id}`, state: task }}>
                            {task.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TaskList;
