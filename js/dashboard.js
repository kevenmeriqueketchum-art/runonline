const screens = document.querySelectorAll(".screen");
const navItems = document.querySelectorAll(".nav-item");

const storedRunner =
  JSON.parse(localStorage.getItem("runonlineRunner")) || {};

const groupData = {

  "Getting Started": {
    shortName: "Getting Started",
    icon: "🌱",

    description:
      "For runners building consistency, learning the basics and working toward their first continuous runs.",

    weeklyGoal:
      "3 sessions",

    challengeTitle:
      "Three Days Moving",

    challengeDescription:
      "Complete three run/walk sessions this week. Distance does not matter yet — consistency does.",

    challengeTarget:
      "3 run/walk sessions",

    nextStep:
      "Build toward running continuously and eventually completing your first 5K."
  },


  "5K Community": {
    shortName: "5K",
    icon: "🏃",

    description:
      "For runners working toward their first 5K or building the consistency needed to run 3.1 miles comfortably.",

    weeklyGoal:
      "3 runs",

    challengeTitle:
      "Build Your 5K Base",

    challengeDescription:
      "Complete three run or run/walk sessions this week. Make one of them your longest comfortable session of the week.",

    challengeTarget:
      "3 sessions",

    nextStep:
      "Build enough consistency to comfortably complete 3.1 miles."
  },


  "5K & 10K Community": {
    shortName: "5K & 10K",
    icon: "⚡",

    description:
      "For runners who have started building a base and are ready to increase endurance beyond the 5K distance.",

    weeklyGoal:
      "3 runs",

    challengeTitle:
      "Beyond the 5K",

    challengeDescription:
      "Complete three runs this week and make one of them longer than your normal 5K distance.",

    challengeTarget:
      "3 runs + 1 longer run",

    nextStep:
      "Gradually build the endurance needed for 6.2 miles."
  },


  "10K Community": {
    shortName: "10K",
    icon: "⚡",

    description:
      "For runners who can already handle a 5K and want to build toward 6.2 miles.",

    weeklyGoal:
      "3 runs",

    challengeTitle:
      "Go Beyond 3.1",

    challengeDescription:
      "Complete three runs this week. Make one an easy run that extends beyond 3.1 miles.",

    challengeTarget:
      "3 runs + 1 run over 5K",

    nextStep:
      "Develop enough aerobic endurance to comfortably cover 10K."
  },


  "Distance Running Community": {
    shortName: "Distance Running",
    icon: "🔥",

    description:
      "For runners building higher weekly mileage and preparing for longer-distance goals.",

    weeklyGoal:
      "3–4 runs",

    challengeTitle:
      "Build the Week",

    challengeDescription:
      "Complete at least three runs this week and include one longer, easy-effort run.",

    challengeTarget:
      "3+ runs",

    nextStep:
      "Continue increasing consistency before specializing toward a half marathon or marathon."
  },


  "Half Marathon Community": {
    shortName: "Half Marathon",
    icon: "🔥",

    description:
      "For runners preparing to cover 13.1 miles.",

    weeklyGoal:
      "3–4 runs",

    challengeTitle:
      "Long Run Weekend",

    challengeDescription:
      "Run consistently through the week and complete one comfortable long run on the weekend.",

    challengeTarget:
      "3–4 runs + long run",

    nextStep:
      "Build the endurance and consistency needed to cover 13.1 miles."
  },


  "Marathon Community": {
    shortName: "Marathon",
    icon: "🏅",

    description:
      "For runners preparing for the 26.2-mile marathon distance.",

    weeklyGoal:
      "4+ runs",

    challengeTitle:
      "Long Run Commitment",

    challengeDescription:
      "Complete your planned weekly runs and protect time for one dedicated easy long run.",

    challengeTarget:
      "Consistent week + long run",

    nextStep:
      "Develop the durability and aerobic base required for marathon training."
  },


  "High Mileage Community": {
    shortName: "High Mileage",
    icon: "🏅",

    description:
      "For experienced runners who already maintain substantial weekly running volume.",

    weeklyGoal:
      "Stay consistent",

    challengeTitle:
      "Consistency Over Hero Miles",

    challengeDescription:
      "Complete your planned week without turning easy days into races. Consistency wins.",

    challengeTarget:
      "Complete the planned week",

    nextStep:
      "Continue developing durability, recovery habits and race-specific fitness."
  },


  "Ultra Community": {
    shortName: "Ultra",
    icon: "⛰️",

    description:
      "For runners preparing to go beyond the marathon distance.",

    weeklyGoal:
      "Time on feet",

    challengeTitle:
      "Time On Feet",

    challengeDescription:
      "Complete one intentionally easy endurance session focused on steady time moving rather than pace.",

    challengeTarget:
      "1 endurance-focused long session",

    nextStep:
      "Build endurance, durability and comfort spending extended time on your feet."
  },


  "Triathlon Community": {
    shortName: "Triathlon",
    icon: "🏊🚴🏃",

    description:
      "For athletes balancing running with swimming and cycling.",

    weeklyGoal:
      "3 runs",

    challengeTitle:
      "Run Off The Bike",

    challengeDescription:
      "Complete your normal running this week and include one short, easy run after a bike session.",

    challengeTarget:
      "3 runs + 1 brick",

    nextStep:
      "Become comfortable running while balancing swim and bike training."
  }

};


function showScreen(screenId) {

  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");

  navItems.forEach(item => {
    item.classList.remove("active");
  });

  const screenMap = {
    homeScreen: 0,
    calendarScreen: 1,
    groupScreen: 2,
    exploreScreen: 3
  };

  if (
    screenMap[screenId] !== undefined &&
    navItems[screenMap[screenId]]
  ) {
    navItems[screenMap[screenId]].classList.add("active");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


function getRunnerGroup() {

  const groupName =
    storedRunner.group || "Getting Started";

  return {
    name: groupName,
    data:
      groupData[groupName] ||
      groupData["Getting Started"]
  };

}


function loadRunnerDashboard() {

  const runnerGroup = getRunnerGroup();

  const groupName = runnerGroup.name;
  const data = runnerGroup.data;

  const groupElement =
    document.getElementById("runnerGroup");

  const groupTitle =
    document.getElementById("groupTitle");

  const groupDescription =
    document.getElementById("groupDescription");

  const weeklyGoal =
    document.getElementById("weeklyGoal");

  const challengeTitle =
    document.getElementById("challengeTitle");

  const challengeDescription =
    document.getElementById("challengeDescription");

  const challengeTarget =
    document.getElementById("challengeTarget");

  const nextStep =
    document.getElementById("nextStep");


  if (groupElement) {
    groupElement.textContent =
      `${data.icon} ${data.shortName}`;
  }

  if (groupTitle) {
    groupTitle.textContent =
      `${data.icon} ${data.shortName}`;
  }

  if (groupDescription) {
    groupDescription.textContent =
      data.description;
  }

  if (weeklyGoal) {
    weeklyGoal.textContent =
      data.weeklyGoal;
  }

  const groupWeeklyGoal =
    document.getElementById("groupWeeklyGoal");

  if (groupWeeklyGoal) {
    groupWeeklyGoal.textContent =
      data.weeklyGoal;
  }

  if (challengeTitle) {
    challengeTitle.textContent =
      data.challengeTitle;
  }

  if (challengeDescription) {
    challengeDescription.textContent =
      data.challengeDescription;
  }

  if (challengeTarget) {
    challengeTarget.textContent =
      data.challengeTarget;
  }

  if (nextStep) {
    nextStep.textContent =
      data.nextStep;
  }

}


function getRuns() {

  return (
    JSON.parse(
      localStorage.getItem("runonlineRuns")
    ) || []
  );

}


function getCurrentWeekMileage() {

  const runs = getRuns();

  const today = new Date();

  const startOfWeek = new Date(today);

  const day =
    startOfWeek.getDay();

  const difference =
    day === 0 ? -6 : 1 - day;

  startOfWeek.setDate(
    startOfWeek.getDate() + difference
  );

  startOfWeek.setHours(0, 0, 0, 0);


  let total = 0;

  runs.forEach(run => {

    const runDate =
      new Date(run.date);

    if (runDate >= startOfWeek) {

      total +=
        Number(run.distance) || 0;

    }

  });

  return total;

}


function updateMileageDisplay() {

  const mileage =
    getCurrentWeekMileage();

  const mileageNumber =
    document.getElementById("currentMileage");

  if (mileageNumber) {

    mileageNumber.textContent =
      `${mileage.toFixed(2)} miles`;

  }

}


const runForm =
  document.getElementById("runForm");


if (runForm) {

  runForm.addEventListener(
    "submit",
    event => {

      event.preventDefault();

      const distance =
        document
          .getElementById("distanceInput")
          .value;

      const time =
        document
          .getElementById("timeInput")
          .value;

      const notes =
        document
          .getElementById("runNotes")
          .value;

      const share =
        document
          .getElementById("shareSelect")
          .value;


      const run = {

        distance:
          Number(distance),

        time,

        notes,

        share,

        date:
          new Date().toISOString()

      };


      const savedRuns =
        getRuns();


      savedRuns.unshift(run);


      localStorage.setItem(
        "runonlineRuns",
        JSON.stringify(savedRuns)
      );


      document
        .getElementById(
          "runSavedMessage"
        )
        .textContent =
          `✓ ${distance} miles logged.`;


      runForm.reset();


      updateMileageDisplay();

    }
  );

}


loadRunnerDashboard();
updateMileageDisplay();
