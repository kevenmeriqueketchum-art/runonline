let authMode = "signup";

const authForm =
  document.getElementById("authForm");

const switchModeButton =
  document.getElementById("switchMode");

const signupFields =
  document.getElementById("signupFields");

const authTitle =
  document.getElementById("authTitle");

const authSubtitle =
  document.getElementById("authSubtitle");

const submitButton =
  document.getElementById("submitButton");

const authMessage =
  document.getElementById("authMessage");


function setMessage(message) {
  authMessage.textContent = message;
}


function switchAuthMode() {

  authMode =
    authMode === "signup"
      ? "login"
      : "signup";


  if (authMode === "login") {

    signupFields.style.display = "none";

    authTitle.textContent =
      "Welcome back.";

    authSubtitle.textContent =
      "Pick up where you left off.";

    submitButton.textContent =
      "Log In";

    switchModeButton.textContent =
      "New to RunOnline? Create an account";

  } else {

    signupFields.style.display = "grid";

    authTitle.textContent =
      "Create your account.";

    authSubtitle.textContent =
      "Your running community starts here.";

    submitButton.textContent =
      "Create Account";

    switchModeButton.textContent =
      "Already have an account? Log in";

  }

  setMessage("");
}


switchModeButton.addEventListener(
  "click",
  switchAuthMode
);


authForm.addEventListener(
  "submit",
  async event => {

    event.preventDefault();

    setMessage("");

    submitButton.disabled = true;


    const email =
      document
        .getElementById("email")
        .value
        .trim();

    const password =
      document
        .getElementById("password")
        .value;


    try {

      if (authMode === "signup") {

        const displayName =
          document
            .getElementById("displayName")
            .value
            .trim();

        const username =
          document
            .getElementById("username")
            .value
            .trim()
            .toLowerCase();


        if (!displayName || !username) {

          setMessage(
            "Enter a display name and username."
          );

          return;

        }


        const {
          data,
          error
        } =
          await runOnlineSupabase.auth.signUp({
            email,
            password,

            options: {
              data: {
                display_name: displayName,
                username: username
              }
            }
          });


        if (error) {
          throw error;
        }


        if (data.session) {

          await createProfile(
            data.user,
            displayName,
            username
          );

          window.location.href =
            "../index.html?onboarding=true";

        } else {

          setMessage(
            "Account created. Check your email to confirm your account, then log in."
          );

        }


      } else {

        const {
          data,
          error
        } =
          await runOnlineSupabase.auth
            .signInWithPassword({
              email,
              password
            });


        if (error) {
          throw error;
        }


        if (data.user) {

          window.location.href =
            "dashboard.html";

        }

      }


    } catch (error) {

      console.error(error);

      setMessage(
        error.message ||
        "Something went wrong."
      );


    } finally {

      submitButton.disabled = false;

    }

  }
);


async function createProfile(
  user,
  displayName,
  username
) {

  const {
    error
  } =
    await runOnlineSupabase
      .from("profiles")
      .upsert({
        id: user.id,
        display_name: displayName,
        username: username
      });


  if (error) {
    throw error;
  }

}
