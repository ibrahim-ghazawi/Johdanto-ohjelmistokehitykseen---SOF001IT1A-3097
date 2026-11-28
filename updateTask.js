// Päivittää tehtävän status-tiedon ja viimeisen päivitysajan.
function updateTask(taskName, newStatus) {
    // Etsitään tehtävä nimen perusteella.
    const task = tasks.find(t => t.name === taskName);

    // Jos tehtävää ei löydy, ei tehdä mitään.
    if (!task) {
        return;
    }

    task.status = newStatus;
    task.updatedAt = new Date();
}
