function startTest() {
  let score = 0;

  let sleep = prompt("How many hours do you sleep per day?");
  if (Number(sleep) >= 4) score++;

  let music = prompt("Do you enjoy music? (yes/no)");
  if (music.toLowerCase() === "yes") score++;

  let tired = prompt("Do you get tired? (yes/no)");
  if (tired.toLowerCase() === "yes") score++;

  if (score >= 3) {
    alert("You are definitely human!");
  } else if (score >= 1) {
    alert("Half human, half robot!");
  } else {
    alert("Robot detected!");
  }
}