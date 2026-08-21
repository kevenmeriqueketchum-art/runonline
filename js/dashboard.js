const screens = document.querySelectorAll(".screen");
const navItems = document.querySelectorAll(".nav-item");

let currentUser = null;
let currentProfile = null;

const groupData = {

  "Getting Started": {
    shortName: "Getting Started",
    icon: "🌱",
    description:
      "For runners building consistency, learning the basics and working toward their first continuous runs.",
    weeklyGoal: "3 sessions",
    challengeTitle: "Three Days Moving",
    challengeDescription:
      "Complete three run/walk sessions this week. Distance does not matter yet — consistency does.",
    challengeTarget: "3 run/walk sessions",
    nextStep:
      "Build toward running continuously and eventually completing your first 5K."
  },

  "5K Community": {
    shortName: "5K",
    icon: "🏃",
    description:
      "For runners working toward their first 5K or building the consistency needed to run 3.1 miles comfortably.",
    weeklyGoal: "3 runs",
    challengeTitle: "Build Your 5K Base",
    challengeDescription:
      "Complete three run or run/walk sessions this week. Make one of them your longest comfortable session of the week.",
    challengeTarget: "3 sessions",
    nextStep:
      "Build enough consistency to comfortably complete 3.1 miles."
  },

  "5K & 10K Community": {
    shortName: "5K & 10K",
    icon: "⚡",
    description:
      "For runners who have started building a base and are ready to increase endurance beyond the 5K distance.",
    weeklyGoal: "3 runs",
    challengeTitle: "Beyond the 5K",
    challengeDescription:
      "Complete three runs this week and make one of them longer than your normal 5K distance.",
    challengeTarget: "3 runs + 1 longer run",
    nextStep:
      "Gradually build the endurance needed for 6.2 miles."
  },

  "10K Community": {
    shortName: "10K",
    icon: "⚡",
    description:
      "For runners who can already handle a 5K and want to build toward 6.2 miles.",
    weeklyGoal: "3 runs",
    challengeTitle: "Go Beyond 3.1",
    challengeDescription:
      "Complete three runs this week. Make one an easy run that extends beyond 3.1 miles.",
    challengeTarget: "3 runs + 1 run over 5K",
    nextStep:
      "Develop enough aerobic endurance to comfortably cover 10K."
  },


  "Distance Running Community": {
    shortName: "Distance Running",
    icon: "🔥",
    description:
      "For runners building higher weekly mileage and preparing for longer-distance goals.",
    weeklyGoal: "3–4 runs",
    challengeTitle: "Build the Week",
    challengeDescription:
      "Complete at least three runs this week and include one longer, easy-effort run.",
    challengeTarget: "3+ runs",
    nextStep:
      "Continue increasing consistency before specializing toward a half marathon or marathon."
  },

  "Half Marathon Community": {
    shortName: "Half Marathon",
    icon: "🔥",
    description:
      "For runners preparing to cover 13.1 miles.",
    weeklyGoal: "3–4 runs",
    challengeTitle: "Long Run Weekend",
    challengeDescription:
      "Run consistently through the week and complete one comfortable long run on the weekend.",
    challengeTarget: "3–4 runs + long run",
    nextStep:
      "Build the endurance and consistency needed to cover 13.1 miles."
  },

  "Marathon Community": {
    shortName: "Marathon",
    icon: "🏅",
    description:
      "For runners preparing for the 26.2-mile marathon distance.",
    weeklyGoal: "4+ runs",
    challengeTitle: "Long Run Commitment",
    challengeDescription:
      "Complete your planned weekly runs and protect time for one dedicated easy long run.",
    challengeTarget: "Consistent week + long run",
    nextStep:
      "Develop the durability and aerobic base required for marathon training."
  },

  "High Mileage Community": {
    shortName: "High Mileage",
    icon: "🏅",
    description:
      "For experienced runners who already maintain substantial weekly running volume.",
    weeklyGoal: "Stay consistent",
    challengeTitle: "Consistency Over Hero Miles",
    challengeDescription:
      "Complete your planned week without turning easy days into races. Consistency wins.",
    challengeTarget: "Complete the planned week",
    nextStep:
      "Continue developing durability, recovery habits and race-specific fitness."
  },


  "Ultra Community": {
    shortName: "Ultra",
    icon: "⛰️",
    description:
      "For runners preparing to go beyond the marathon distance.",
    weeklyGoal: "Time on feet",
    challengeTitle: "Time On Feet",
    challengeDescription:
      "Complete one intentionally easy endurance session focused on steady time moving rather than pace.",
    challengeTarget: "1 endurance-focused long session",
    nextStep:
      "Build endurance, durability and comfort spending extended time on your feet."
  },

  "Triathlon Community": {
    shortName: "Triathlon",
    icon: "🏊🚴🏃",
    description:
      "For athletes balancing running with swimming and cycling.",
    weeklyGoal: "3 runs",
    challengeTitle: "Run Off The Bike",
    challengeDescription:
      "Complete your normal running this week and include one short, easy run after a bike session.",
    challengeTarget: "3 runs + 1 brick",
    nextStep:
      "Become comfortable running while balancing swim and bike training."
  }

};

function showScreen(screenId) {

  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}

function getGroupData(groupName) {
  return groupData[groupName] || groupData["Getting Started"];
}


async function requireUser() {

  const {
    data: { user },
    error
  } = await runOnlineSupabase.auth.getUser();

  if (error) {
    console.error("Auth error:", error);
  }

  if (!user) {
    window.location.href = "auth.html";
    return null;
  }

  currentUser = user;

  return user;
}

async function loadProfile() {

  if (!currentUser) {
    return;
  }

  const {
    data,
    error
  } = await runOnlineSupabase
    .from("profiles")
    .select("*")
    .eq("id", currentUser.id)
    .single();

  if (error) {
    console.error(
      "Could not load profile:",
      error
    );
    return;
  }

  currentProfile = data;

  renderProfile();
}

function renderProfile() {

  if (!currentProfile) {
    return;
  }

  const groupName =
    currentProfile.running_group ||
    "Getting Started";

  const data =
    getGroupData(groupName);

  const groupElement =
    document.getElementById("runnerGroup");

  const groupTitle =
    document.getElementById("groupTitle");

  const groupDescription =
    document.getElementById("groupDescription");

  const weeklyGoal =
    document.getElementById("weeklyGoal");

  const groupWeeklyGoal =
    document.getElementById("groupWeeklyGoal");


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

function parseDurationToSeconds(value) {

  if (!value) {
    return null;
  }

  const parts =
    value.split(":").map(Number);

  if (parts.some(Number.isNaN)) {
    return null;
  }


  if (parts.length === 3) {
    return (
      parts[0] * 3600 +
      parts[1] * 60 +
      parts[2]
    );
  }

  if (parts.length === 2) {
    return (
      parts[0] * 60 +
      parts[1]
    );
  }

  return null;
}

function mapVisibility(value) {

  if (value === "Private") {
    return "private";
  }

  if (value === "All RunOnline") {
    return "public";
  }

  return "group";
}

async function saveRun(event) {

  event.preventDefault();

  if (!currentUser) {
    return;
  }

  const distance =
    Number(
      document.getElementById("distanceInput").value
    );

  const time =
    document.getElementById("timeInput").value.trim();

  const notes =
    document.getElementById("runNotes").value.trim();

  const share =
    document.getElementById("shareSelect").value;

  const message =
    document.getElementById("runSavedMessage");


  if (!distance || distance <= 0) {
    message.textContent =
      "Enter a valid distance.";
    return;
  }

  if (!isValidTimeFormat(time)) {
    message.textContent =
      "Enter time as MM:SS or HH:MM:SS.";
    return;
  }

  message.textContent =
    "Saving run...";

  const {
    error
  } = await runOnlineSupabase
    .from("runs")
    .insert({
      user_id:
        currentUser.id,

      distance_miles:
        distance,

      duration_seconds:
        parseDurationToSeconds(time),

      notes:
        notes || null,

      feeling:
        selectedFeeling,

      visibility:
        mapVisibility(share),

      run_date:
        new Date().toISOString()
    });

  if (error) {
    console.error(
      "Could not save run:",
      error
    );

    message.textContent =
      "Could not save your run.";

    return;
  }

  message.textContent =
    `✓ ${distance.toFixed(2)} miles logged successfully.`;

  document
    .getElementById("runForm")
    .reset();

  selectedFeeling = null;

  document
    .querySelectorAll(".feeling-row button")
    .forEach(button => {
      button.classList.remove("selected-feeling");
    });

  await loadWeeklyMileage();
  await loadRecentRuns();

  setTimeout(() => {
    showScreen("homeScreen");
    message.textContent = "";
  }, 700);
}

function getStartOfWeekISO() {

  const now =
    new Date();

  const start =
    new Date(now);


  const day =
    start.getDay();

  const difference =
    day === 0 ? -6 : 1 - day;

  start.setDate(
    start.getDate() + difference
  );

  start.setHours(
    0, 0, 0, 0
  );

  return start.toISOString();
}

async function loadWeeklyMileage() {

  if (!currentUser) {
    return;
  }

  const {
    data,
    error
  } = await runOnlineSupabase
    .from("runs")
    .select("distance_miles")
    .eq("user_id", currentUser.id)
    .gte(
      "run_date",
      getStartOfWeekISO()
    );

  if (error) {
    console.error(
      "Could not load weekly mileage:",
      error
    );

    return;
  }

  const total =
    data.reduce(
      (sum, run) =>
        sum + Number(run.distance_miles),
      0
    );

  const mileageElement =
    document.getElementById("currentMileage");

  if (mileageElement) {
    mileageElement.textContent =
      `${total.toFixed(2)} miles`;
  }

  updatePersonalGoalProgress(total);

}


async function initializeDashboard() {

  const user =
    await requireUser();

  if (!user) {
    return;
  }

  await loadProfile();

  await loadWeeklyMileage();

  await loadRecentRuns();
}

const runForm =
  document.getElementById("runForm");

if (runForm) {
  runForm.addEventListener(
    "submit",
    saveRun
  );
}

initializeDashboard();

let selectedFeeling = null;

const feelingButtons =
  document.querySelectorAll(".feeling-row button");

feelingButtons.forEach(button => {

  button.addEventListener("click", () => {

    feelingButtons.forEach(item => {
      item.classList.remove("selected-feeling");
    });

    button.classList.add("selected-feeling");

    selectedFeeling =
      button.textContent.trim();

  });

});

function setupFeelingButtons() {

  const buttons =
    document.querySelectorAll(".feeling-row button");

  buttons.forEach(button => {

    button.addEventListener("click", () => {

      buttons.forEach(item => {
        item.classList.remove("selected-feeling");
      });

      button.classList.add("selected-feeling");

      selectedFeeling =
        button.textContent.trim();

    });

  });

}

setupFeelingButtons();

async function loadRecentRuns() {

  if (!currentUser) {
    return;
  }

  const recentRunsElement =
    document.getElementById("recentRuns");

  if (!recentRunsElement) {
    return;
  }

  const {
    data,
    error
  } = await runOnlineSupabase
    .from("runs")
    .select(`
      id,
      distance_miles,
      duration_seconds,
      notes,
      feeling,
      visibility,
      run_date
    `)
    .eq("user_id", currentUser.id)
    .order("run_date", {
      ascending: false
    })
    .limit(5);

  if (error) {
    console.error(
      "Could not load recent runs:",
      error
    );

    recentRunsElement.innerHTML =
      '<p class="muted">Could not load recent runs.</p>';

    return;
  }

  renderRecentRuns(data || []);
}


function formatDuration(seconds) {

  if (seconds === null || seconds === undefined) {
    return "No time";
  }

  const totalSeconds =
    Number(seconds);

  const hours =
    Math.floor(totalSeconds / 3600);

  const minutes =
    Math.floor((totalSeconds % 3600) / 60);

  const secs =
    totalSeconds % 60;

  if (hours > 0) {
    return (
      `${hours}:` +
      `${String(minutes).padStart(2, "0")}:` +
      `${String(secs).padStart(2, "0")}`
    );
  }

  return (
    `${minutes}:` +
    `${String(secs).padStart(2, "0")}`
  );
}


function formatPace(distance, seconds) {

  if (!distance || !seconds) {
    return "No pace";
  }

  const paceSeconds =
    Number(seconds) / Number(distance);

  const minutes =
    Math.floor(paceSeconds / 60);

  const secs =
    Math.round(paceSeconds % 60);

  return (
    `${minutes}:` +
    `${String(secs).padStart(2, "0")} /mi`
  );
}


function formatRunDate(value) {

  const date =
    new Date(value);

  return date.toLocaleDateString(
    undefined,
    {
      month: "short",
      day: "numeric"
    }
  );
}


function renderRecentRuns(runs) {

  const recentRunsElement =
    document.getElementById("recentRuns");

  if (!recentRunsElement) {
    return;
  }

  if (!runs.length) {

    recentRunsElement.innerHTML = `
      <p class="muted">
        No runs logged yet.
      </p>
    `;

    return;
  }

  recentRunsElement.innerHTML =
    runs.map(run => {

      const distance =
        Number(run.distance_miles);

      const duration =
        formatDuration(run.duration_seconds);

      const pace =
        formatPace(
          distance,
          run.duration_seconds
        );

      const date =
        formatRunDate(run.run_date);

      const feeling =
        run.feeling || "🏃";

      const notes =
        run.notes
          ? `<p class="recent-run-notes">${run.notes}</p>`
          : "";

      return `
        <article class="recent-run-card">

          <div class="recent-run-top">

            <div>
              <p class="small-label">
                ${date}
              </p>

              <h3>
                ${distance.toFixed(2)} miles
              </h3>
            </div>

            <div class="recent-run-feeling">
              ${feeling}
            </div>

          </div>

          <div class="recent-run-stats">

            <span>
              ⏱ ${duration}
            </span>

            <span>
              ⚡ ${pace}
            </span>

          </div>

          ${notes}

        </article>
      `;

    }).join("");

}


function isValidTimeFormat(value) {

  if (!value) {
    return false;
  }

  const pattern =
    /^(?:\d{1,2}:[0-5]\d|(?:\d{1,2}):[0-5]\d:[0-5]\d)$/;

  return pattern.test(value);
}


function openGoalEditor() {

  const modal =
    document.getElementById("goalModal");

  const input =
    document.getElementById("goalMileageInput");

  if (
    currentProfile &&
    currentProfile.personal_weekly_goal
  ) {
    input.value =
      currentProfile.personal_weekly_goal;
  }

  modal.style.display =
    "flex";
}


function closeGoalEditor() {

  const modal =
    document.getElementById("goalModal");

  modal.style.display =
    "none";
}


async function savePersonalGoal() {

  if (!currentUser) {
    return;
  }

  const input =
    document.getElementById("goalMileageInput");

  const message =
    document.getElementById("goalMessage");

  const goal =
    Number(input.value);

  if (!goal || goal <= 0) {

    message.textContent =
      "Enter a valid weekly mileage goal.";

    return;
  }

  message.textContent =
    "Saving goal...";

  const {
    error
  } = await runOnlineSupabase
    .from("profiles")
    .update({
      personal_weekly_goal:
        goal,

      updated_at:
        new Date().toISOString()
    })
    .eq("id", currentUser.id);

  if (error) {

    console.error(
      "Could not save weekly goal:",
      error
    );

    message.textContent =
      "Could not save your goal.";

    return;
  }

  currentProfile.personal_weekly_goal =
    goal;

  message.textContent =
    "✓ Weekly goal saved.";

  await loadWeeklyMileage();

  setTimeout(() => {
    closeGoalEditor();
    message.textContent = "";
  }, 600);
}


function updatePersonalGoalProgress(currentMileage) {

  const display =
    document.getElementById("personalGoalDisplay");

  const bar =
    document.getElementById("personalGoalProgressBar");

  const status =
    document.getElementById("personalGoalStatus");

  if (!display || !bar || !status) {
    return;
  }

  if (!currentProfile) {
    return;
  }

  const recommendation =
    calculateRecommendedWeeklyTarget(currentProfile);

  if (recommendation.type === "sessions") {

    display.textContent =
      recommendation.label;

    bar.style.width =
      "0%";

    status.textContent =
      "Focus on completing three consistent run/walk sessions this week.";

    return;
  }

  const goal =
    recommendation.target;

  const percentage =
    Math.min(
      (currentMileage / goal) * 100,
      100
    );

  const remaining =
    Math.max(
      goal - currentMileage,
      0
    );

  display.textContent =
    `${currentMileage.toFixed(2)} / ${goal.toFixed(1)} miles`;

  bar.style.width =
    `${percentage}%`;

  if (remaining > 0) {

    status.textContent =
      `${remaining.toFixed(2)} miles to go this week.`;

  } else {

    status.textContent =
      "Weekly goal complete. 🔥";

  }

}


function calculateRecommendedWeeklyTarget(profile) {

  const group =
    profile.running_group || "Getting Started";

  const mileageRange =
    profile.weekly_mileage_range || "";

  if (group === "Getting Started") {
    return {
      type: "sessions",
      target: 3,
      label: "3 run/walk sessions"
    };
  }

  if (group === "5K Community") {

    if (
      mileageRange.includes("Not running") ||
      mileageRange.includes("1-10")
    ) {
      return {
        type: "miles",
        target: 8,
        label: "8 miles"
      };
    }

    return {
      type: "miles",
      target: 12,
      label: "12 miles"
    };
  }

  if (
    group === "10K Community" ||
    group === "5K & 10K Community"
  ) {

    if (mileageRange.includes("1-10")) {
      return {
        type: "miles",
        target: 10,
        label: "10 miles"
      };
    }

    if (mileageRange.includes("10-20")) {
      return {
        type: "miles",
        target: 15,
        label: "15 miles"
      };
    }

    return {
      type: "miles",
      target: 18,
      label: "18 miles"
    };
  }


  if (
    group === "Half Marathon Community" ||
    group === "Distance Running Community"
  ) {

    if (mileageRange.includes("10-20")) {
      return {
        type: "miles",
        target: 18,
        label: "18 miles"
      };
    }

    if (mileageRange.includes("20-35")) {
      return {
        type: "miles",
        target: 24,
        label: "24 miles"
      };
    }

    return {
      type: "miles",
      target: 20,
      label: "20 miles"
    };
  }

  if (
    group === "Marathon Community" ||
    group === "High Mileage Community"
  ) {

    if (mileageRange.includes("20-35")) {
      return {
        type: "miles",
        target: 30,
        label: "30 miles"
      };
    }

    if (mileageRange.includes("35-50")) {
      return {
        type: "miles",
        target: 40,
        label: "40 miles"
      };
    }

    if (mileageRange.includes("50+")) {
      return {
        type: "miles",
        target: 50,
        label: "50 miles"
      };
    }

    return {
      type: "miles",
      target: 28,
      label: "28 miles"
    };
  }

  if (group === "Ultra Community") {

    if (mileageRange.includes("35-50")) {
      return {
        type: "miles",
        target: 45,
        label: "45 miles"
      };
    }

    if (mileageRange.includes("50+")) {
      return {
        type: "miles",
        target: 55,
        label: "55 miles"
      };
    }

    return {
      type: "miles",
      target: 35,
      label: "35 miles"
    };
  }

  if (group === "Triathlon Community") {

    if (mileageRange.includes("20-35")) {
      return {
        type: "miles",
        target: 18,
        label: "18 run miles"
      };
    }

    return {
      type: "miles",
      target: 14,
      label: "14 run miles"
    };
  }

  return {
    type: "miles",
    target: 10,
    label: "10 miles"
  };
}

