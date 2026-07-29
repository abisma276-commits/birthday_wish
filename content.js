/* ============================================================
   EDIT EVERYTHING HERE.
   You never need to touch the other files.
   Keep the quotes " " and the commas , exactly where they are.
   ============================================================ */

const CONTENT = {

  /* ---------- THE BASICS ---------- */
  name: "HAMZA",
  age: 30,
  password: "madam",        // not case sensitive, spaces ignored


  /* ---------- PAGE 1 · THE TURNSTILE ---------- */
  login: {
    kicker: "MATCH DAY PASS",
    title: "One gate.<br>One password.",
    sub: "What do you always call me?",
    placeholder: "password",
    button: "ENTER",

    // Shown one at a time, in order, each time he gets it wrong.
    // The last one gives it away so he can never get stuck.
    hints: [
      "Nope. And it's not special. Everyone calls me this, you just say it the most.",
      "It's a title. A respectful one. Allegedly.",
      "Five letters. Starts with M. You say it in that voice.",
      "M _ _ _ M. That's all you're getting.",
      "Still? You've called me this a thousand times."
    ]
  },


  /* ---------- PAGE 2 · PENALTY SHOOTOUT ---------- */
  pk: {
    title: "Take your penalties.",
    label: "PENALTY SHOOTOUT",
    help: "tap anywhere in the goal to shoot",
    shots: 5,                 // how many penalties he takes
    goalShout: "GOAL!",
    saveShout: "SAVED!",

    // shown on the results screen after the last penalty
    resultLabel: "FINAL SCORE",
    resultLine: "Another year passed, yet the light in your eyes still outshines the candles on your cake.",
    next: "HALF TIME →"
  },

  portraitCaption: "MAN OF THE MATCH",


  /* ---------- PAGE 3 · THE MANGOES ---------- */
  mangoIntro: "Half time. Have a mango.",
  mangoHelp: "tap them",

  // Add or remove freely — the page counts them automatically.
  mangoes: [
    "You call me samajhdar. I have decided to take it as a compliment.",
    "You are good at comforting people. Not by saying the right thing, but by never saying the wrong one.",
    "You have never once made me uncomfortable. I don't think you realise how rare that is.",
    "You called me mom tom because you decided I was a burger. For the record: I am not.",
    "I never used emojis before you. Look what you have done to me. 🙂",
    "You are carefree in a way I could never be.",
    "Nothing bothers you. I have been quietly studying how.",
    "I enjoy talking to you. That is the whole thing."
  ],


  /* ---------- PAGE 4 · FULL TIME ---------- */
  finalScoreLabel: "STOPPAGE TIME",

  // Each string is its own paragraph. The last one is styled large and gold.
  letter: [
    "I know it's late, and I am sorry for that. My bad.",
    "Out of billions of people, countless cities, and endless possibilities, somehow our paths crossed.",
    "You told me once that it's never about luxurious gifts and things like that. It's always about how the next person made you feel. And on your first birthday with me, I made you feel so unspecial. 😂",
    "But I will be serious now. I pray that you win in your life, and get the things you are working towards. And last but not least, may Allah give you enough strength to keep putting up with me.",
    "Saving the best wishes for last!",
    "Belated happy birthday, Hamza."
  ],

  signOff: "— MADAM",

  // Drop an .mp3 into the assets folder and put its filename here.
  // Leave it as "" and the player just won't appear.
  song: "",
  songTitle: "",
  songArtist: ""
};
