const runner = {
  experience: "",
  mileage: 0,
  mileageRange: "",
  longestRun: 0,
  longestRunRange: "",
  goal: "",
  group: ""
};


function startOnboarding() {

  document.getElementById("onboarding").style.display = "flex";

  showQuestion("question1", 1);

}


function closeOnboarding() {

  document.getElementById("onboarding").style.display = "none";

}


function showQuestion(id, step) {

  document.querySelectorAll(".question").forEach(question => {

    question.classList.remove("active");

  });

  document.getElementById(id).classList.add("active");


  if (step) {

    document.getElementById("progressBar").style.width =
      `${step * 25}%`;

  }

}


function selectExperience(value) {

  runner.experience = value;

  showQuestion("question2", 2);

}


function selectMileage(value) {

  runner.mileage = value;

  if (value === 0) {
    runner.mileageRange = "Not running consistently yet";
  }

  else if (value === 5) {
    runner.mileageRange = "1-10 miles";
  }

  else if (value === 15) {
    runner.mileageRange = "10-20 miles";
  }

  else if (value === 27) {
    runner.mileageRange = "20-35 miles";
  }

  else if (value === 42) {
    runner.mileageRange = "35-50 miles";
  }

  else {
    runner.mileageRange = "50+ miles";
  }

  showQuestion("question3", 3);

}


function selectLongest(value) {

  runner.longestRun = value;

  if (value === 0) {
    runner.longestRunRange = "Haven't started yet";
  }

  else if (value === 1) {
    runner.longestRunRange = "Under 2 miles";
  }

  else if (value === 3) {
    runner.longestRunRange = "2-4 miles";
  }

  else if (value === 5) {
    runner.longestRunRange = "4-6 miles";
  }

  else if (value === 8) {
    runner.longestRunRange = "6-10 miles";
  }

  else {
    runner.longestRunRange = "10+ miles";
  }

  showQuestion("question4", 4);

}


async function selectGoal(value) {

  runner.goal = value;

  determineGroup();

  await saveOnboardingToSupabase();

}


function determineGroup() {

  let group = "";
  let description = "";


  if (
    runner.goal === "starter" ||
    (
      runner.experience === "new" &&
      runner.mileage === 0
    )
  ) {

    group = "Getting Started";

    description =
      "Build consistency alongside runners learning the same things you are.";

  }


  else if (runner.goal === "5k") {

    group = "5K Community";

    description =
      "Train alongside runners working toward their first or fastest 5K.";

  }


  else if (runner.goal === "10k") {

    group = "10K Community";

    description =
      "Build endurance and speed with runners chasing 6.2 miles.";

  }


  else if (runner.goal === "half") {

    group = "Half Marathon Community";

    description =
      "13.1 is the goal. Share training, long runs and race preparation.";

  }


  else if (runner.goal === "marathon") {

    group = "Marathon Community";

    description =
      "Join runners working through the journey toward 26.2.";

  }


  else if (runner.goal === "ultra") {

    group = "Ultra Community";

    description =
      "For runners going beyond the marathon.";

  }


  else if (runner.goal === "triathlon") {

    group = "Triathlon Community";

    description =
      "Connect with athletes balancing running with swimming and cycling.";

  }


  else if (runner.mileage <= 5) {

    group = "Getting Started";

    description =
      "Build consistency and discover where running can take you.";

  }


  else if (runner.mileage <= 15) {

    group = "5K & 10K Community";

    description =
      "Build consistency, endurance and speed.";

  }


  else if (runner.mileage <= 30) {

    group = "Distance Running Community";

    description =
      "Join runners increasing mileage and working toward bigger goals.";

  }


  else {

    group = "High Mileage Community";

    description =
      "Connect with experienced runners training and racing at higher volume.";

  }


  runner.group = group;


  document.getElementById("result-title").textContent =
    group;


  document.getElementById("result-description").textContent =
    description;


  document.getElementById("progressBar").style.width =
    "100%";


  showQuestion("results");

}


async function saveOnboardingToSupabase() {

  try {

    const {
      data: { user },
      error: userError
    } =
      await runOnlineSupabase.auth.getUser();


    if (userError) {
      throw userError;
    }


    if (!user) {

      /*
      Save answers temporarily so we can use them
      after the user creates an account.
      */

      localStorage.setItem(
        "runonlineRunner",
        JSON.stringify(runner)
      );

      return;

    }


    const {
      error
    } =
      await runOnlineSupabase
        .from("profiles")
        .upsert({

          id:
            user.id,

          experience:
            runner.experience,

          weekly_mileage_range:
            runner.mileageRange,

          longest_run_range:
            runner.longestRunRange,

          goal:
            runner.goal,

          running_group:
            runner.group,

          updated_at:
            new Date().toISOString()

        }, {
          onConflict: "id"
        });


    if (error) {
      throw error;
    }


    /*
    Keep this temporarily for compatibility
    with our current dashboard.
    */

    localStorage.setItem(
      "runonlineRunner",
      JSON.stringify(runner)
    );


    console.log(
      "RunOnline profile saved successfully."
    );


  } catch (error) {

    console.error(
      "Could not save onboarding:",
      error
    );

  }

}


document
  .getElementById("onboarding")
  .addEventListener("click", event => {

    if (event.target === event.currentTarget) {

      closeOnboarding();

    }

  });
