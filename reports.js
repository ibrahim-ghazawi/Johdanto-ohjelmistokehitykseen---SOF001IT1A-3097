//Funktio koostaa tiedon, kuinka moni tehtävistä on
//Not started, In progress ja Done tilassa
//sekä info-tekstin. Tieto palautetaan sitä kutsuneelle taholle
function showReportByStatus(allTasks) {
  let notStarted = 0;
  let inProgress = 0;
  let done = 0;

  for (let i = 0; i < allTasks.length; i++) {
    let status = allTasks[i].status.toLowerCase();

    if (status === "not started") {
      notStarted++;
    } else if (status === "in progress") {
      inProgress++;
    } else if (status === "done") {
      done++;
    }
  }

  let total = allTasks.length;
  let message = "";

  if (notStarted > total * 0.5) {
    message = "Sinulla on liikaa tekemättömiä tehtäviä";
  } else if (done > total * 0.8) {
    message = "Olet ollut ahkera";
  } else {
    message = "Mukavasti menee";
  }

  return {
    notStarted: notStarted,
    inProgress: inProgress,
    done: done,
    message: message,
  };
}
