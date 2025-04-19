import React from 'react';
import { useParams, useLocation, useHistory } from 'react-router-dom';

function TaskDetail() {
    const { taskId } = useParams();
    const location = useLocation();
    const history = useHistory();

    const taskData = location.state || { name: "Task Name", description: "Task Description", status: "In Progress" };

    const handleEditClick = () => {
        history.push(`/edit-task/${taskId}`, { task: taskData });
    };

    return (
        <div>
            <h1>Task Detail</h1>
            <h3>Name: {taskData.name}</h3>
            <p>Description: {taskData.description}</p>
            <p>Status: {taskData.status}</p>
            <button onClick={handleEditClick}>Edit Task</button>
        </div>
    );
}

export default TaskDetail;
