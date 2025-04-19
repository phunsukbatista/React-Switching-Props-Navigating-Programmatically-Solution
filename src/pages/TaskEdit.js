import React, { useState, useEffect } from 'react';
import { useHistory, useLocation, useParams } from 'react-router-dom';

function TaskEdit({ updateTask }) {
    const { taskId } = useParams();
    const location = useLocation();
    const history = useHistory();

    const [taskData, setTaskData] = useState(location.state?.task || { name: "", description: "", status: "" });

    useEffect(() => {
        if (location.state && location.state.task) {
            setTaskData(location.state.task);
        }
    }, [location.state]);

    const handleChange = (e) => {
        setTaskData({ ...taskData, [e.target.name]: e.target.value });
    };

    const handleSave = () => {
        // Call the updateTask function passed as props to save the task
        updateTask(taskId, taskData);
        history.push('/task-list'); // Navigate back to Task List after saving
    };

    return (
        <div>
            <h1>Edit Task</h1>
            <form>
                <label>
                    Task Name:
                    <input
                        type="text"
                        name="name"
                        value={taskData.name}
                        onChange={handleChange}
                    />
                </label>
                <br />
                <label>
                    Task Description:
                    <textarea
                        name="description"
                        value={taskData.description}
                        onChange={handleChange}
                    />
                </label>
                <br />
                <label>
                    Status:
                    <select
                        name="status"
                        value={taskData.status}
                        onChange={handleChange}
                    >
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                        <option value="Pending">Pending</option>
                    </select>
                </label>
                <br />
                <button type="button" onClick={handleSave}>Save</button>
            </form>
        </div>
    );
}

export default TaskEdit;
