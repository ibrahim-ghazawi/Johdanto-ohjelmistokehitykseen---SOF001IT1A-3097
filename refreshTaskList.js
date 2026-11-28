//Funktio päivittää tehtävälistan (task list)
function refreshList() {
    let teksti = "";
    for (let i = 0; i < tasks.length; i++){
        let paivitetty = "";
        if (tasks[i].updatedAt !== null){
            paivitetty = " Updated: " + tasks[i].updatedAt.toLocaleString("fi-FI", {
            dateStyle: "short",
            timeStyle: "short"
        });
        }        
        teksti += tasks[i].name + " - " + tasks[i].status + ". Created: " + tasks[i].createdAt + ". " + paivitetty + " <br>";
    }
    document.getElementById("tasksList").innerHTML = teksti;

}