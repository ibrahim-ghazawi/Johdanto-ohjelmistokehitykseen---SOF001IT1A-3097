function updateTask(taskName, newStatus) {
    let task = null;

    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].name === taskName) {
            task = tasks[i];
            break;
        }
    }

    if (task === null) {
        return;
    }

    task.status = newStatus;
    task.updatedAt = new Date();
}
