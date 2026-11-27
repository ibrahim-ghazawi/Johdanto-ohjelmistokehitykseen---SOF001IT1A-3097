//Funktiolla listätään uusi tehtävä taulukkoon
function addTask(taskName) {
    const now = new Date();
    const createdAt = now.toLocaleString("fi-FI",{
        dateStyle: "short",
        timeStyle: "short"
    });

    const task = {
        name: taskName,
        status: "Not Started",
        createdAt,
        updatedAt: null
    };

    tasks.push(task);
    console.log(tasks)
}
