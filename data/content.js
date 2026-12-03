/* ============================================================================
   CONTENT.JS: THIS IS THE ONLY FILE YOU NEED TO EDIT.
   ----------------------------------------------------------------------------
   Everything on the website comes from this file: your details, your courses,
   your lecture notes and assignments, and your research papers.

   Anything written as  "EDIT ME: ..."  is a placeholder waiting for you.

   Rules to avoid breaking the site:
     - Keep the quotes "like this" around text.
     - Keep the commas between entries.
     - Dates are "YYYY-MM-DD" (year-month-day). Times are 24-hour "HH:MM".
     - A file "path" starts from this folder, e.g. "files/lectures/week01.pdf"
   ========================================================================== */

window.SITE = {

  /* ======================================================================
     0. LIVE ANNOUNCEMENTS (optional)
     Paste the "publish to web" CSV link of the Announcements sheet here, and
     the front page will show whatever has been sent from it. Leave it empty
     to use the announcements written further down this file instead.
     ====================================================================== */
  site: {
    announcementsFeed: "",

    /* Interactive demos page (practice.html). A panel appears on every course
       page while url is filled in; empty it to hide the panel everywhere. */
    practice: {
      url:  "practice.html",
      note: "Five things to try on your phone: guess the correlation, watch sample " +
            "means settle down as the sample grows, see why a test that is right " +
            "95% of the time can still be wrong most times it fires, find the mean, " +
            "median and mode in ten rounds, and sample a field of boreholes three " +
            "different ways to see which method lies to you. Nothing is recorded; " +
            "it all runs on your own device.",
    },

    /* Mid-semester teaching evaluation (the Google Form built by
       ~/course-teaching-evaluation). ONE link covers every course, because the
       form's first question asks which course the student is answering about.
       Paste the link printed by createEvaluation() here and the panel appears
       on all three course pages. Empty the url again to take it down. */
    evaluation: {
      url:  "https://docs.google.com/forms/d/e/1FAIpQLSdZNHaKFs98FS9CJbzpE84oIxXKoTno2Bcu6CjdAYpYadZYjg/viewform",
      note: "Five minutes, completely anonymous, and it carries no marks. Tell me " +
            "what is working and what is not, while there are still weeks left to " +
            "do something about it. No name, no index number, no sign-in: I cannot " +
            "tell which answers are yours. Please do not write your name or anyone " +
            "else's in the boxes.",
    },
  },

  /* ======================================================================
     1. YOU
     ====================================================================== */
  person: {
    name:        "Dr Abdulzeid Yen Anafo",
    title:       "EDIT ME: your position, e.g. Lecturer in Statistics",
    institution: "University of Mines and Technology, Tarkwa",
    email:       "ayanafo@umat.edu.gh",   // your UMaT address, from your CV
    office:      "EDIT ME: office/building, or delete this line",
    officeHours: "EDIT ME: e.g. Tuesdays 14:00–16:00, or by appointment",

    // A short paragraph for the front page. Two or three sentences is plenty.
    bio: "I am a lecturer and researcher in the Department of Computing and " +
         "Data Analytics at the University of Mines and Technology, Tarkwa, " +
         "where I teach mathematical analysis, probability and statistics. " +
         "My research runs in two directions. I build new families of " +
         "probability distributions and study the estimators that fit them; " +
         "and I apply those methods to health data across Ghana: malaria " +
         "burden, air quality, cancer survival and mental health. I care most " +
         "about the point where the mathematics has to survive contact with " +
         "messy, real data. This site is where my students find lecture notes " +
         "and assignments, and where my papers, code and dashboards live.",

    // If this site sits inside your main portfolio (at /teaching/), this is the
    // link back to it. Set it to "" if this site stands on its own.
    parentSite: { url: "../", label: "Back to my main site" },

    // Delete any line you do not use. They appear as buttons on the home page.
    links: {
      scholar:      "https://scholar.google.com/citations?user=HL0V5SgAAAAJ",
      orcid:        "https://orcid.org/0000-0002-9399-8839",
      researchgate: "https://www.researchgate.net/profile/Abdulzeid-Anafo",
      github:       "https://github.com/Zeidyen",
    },
  },

  /* ======================================================================
     2. ANNOUNCEMENTS  (newest first; shown on the front page)
     Use "course" to tag it to one course, or leave it "" for everyone.
     ====================================================================== */
  announcements: [
    {
      date:   "2026-10-17",
      title:  "Welcome to Week 2 \uD83D\uDE42",
      body:   "Welcome back. By now you should have read the Week 1 lecture notes " +
              "(Lecture 1), which are on the course page. Come to class having read " +
              "them, not meaning to. There will be a short quiz on Lecture 1, and it " +
              "will not be announced beforehand, so keep the notes fresh.",
      course: "prob-stats",
    },
    {
      date:   "2026-09-19",
      title:  "Course materials are now online",
      body:   "All lecture notes and assignments will be posted on this site. " +
              "Check your course page before every class.",
      course: "",
    },
  ],

  /* ======================================================================
     3. COURSES
     ----------------------------------------------------------------------
     Each course gets its own page. To add a fifth course, copy one whole
     block from { to }, and give it a new "id" (lowercase, no spaces).
     Set "active" to false for a course you are not teaching this term;
     it stays on the site but is listed under "Previously taught".
     ====================================================================== */
  courses: [

    {
      id:     "math-analysis",
      code:   "EDIT ME: e.g. MATH 301",
      title:  "Mathematical Analysis",
      term:   "EDIT ME: e.g. Semester 1, 2026/2027",
      level:  "EDIT ME: e.g. Third year undergraduate",
      active: true,
      description:
        "EDIT ME: two sentences on what the course covers and what students " +
        "will be able to do by the end of it.",
      meetingTimes: "EDIT ME: e.g. Mon & Wed, 10:00–12:00",
      location:     "EDIT ME: room",

      lectures: [
        // {
        //   week: 1,
        //   date: "2026-09-21",
        //   title: "Sequences and convergence",
        //   topics: ["Definition of a limit", "Monotone convergence"],
        //   files: [
        //     { label: "Notes",  path: "files/lectures/math-analysis/week01.pdf" },
        //     { label: "Slides", path: "files/lectures/math-analysis/week01-slides.pdf" },
        //   ],
        // },
      ],

      assignments: [
        // {
        //   id: "A1", title: "Assignment 1",
        //   due: "2026-10-03", dueTime: "23:59", points: 20,
        //   description: "Questions 1-6 from the handout.",
        //   files: [{ label: "Question paper", path: "files/assignments/math-analysis/A1.pdf" }],
        // },
      ],

      resources: [
        // { title: "Rudin, Principles of Mathematical Analysis", note: "Chapters 1-3", url: "" },
        // { title: "Formula sheet", note: "Allowed in the exam", path: "files/resources/math-analysis/formulas.pdf" },
      ],

      // Leave this out of a course to fall back on the site-wide default below.
      /* Coursework projects. Same fields as assignments. */
      projects: [
        // {
        //   id: "P1", title: "Group project",
        //   due: "2026-11-14", dueTime: "23:59", points: 30,
        //   description: "What the project asks for, and how groups are formed.",
        //   files: [{ label: "Project brief", path: "files/assignments/<course>/P1-brief.pdf" }],
        // },
      ],

      /* Results. READ SECTION 8 AT THE BOTTOM OF THIS FILE FIRST.
         Put a link to a private, signed-in lookup here.
         Never put marks in this file: everything in it is public. */
      results: {
        url:  "",
        note: "",
      },

      /* Housekeeping notes shown near the top of the course page. */
      instructions: [],

      submission: null,
    },

    {
      id:     "prob-stats",
      code:   "CE/EL/MC/CV/GL/GM/ES 361",
      title:  "Probability and Statistics",
      term:    "First Semester, 2026/2027",
      level:   "EDIT ME: e.g. Second year engineering",
      active:  true,
      current: true,
      description:
        "The mathematics of uncertainty for engineers. Every measurement you " +
        "take carries error and variation, and an engineer who cannot quantify " +
        "that cannot say how much to trust the number in front of them. The " +
        "course runs from descriptive statistics through probability and " +
        "distributions to estimation, hypothesis testing and regression.",
      meetingTimes: "EDIT ME: days and times",
      location:     "EDIT ME: room",

      /* Welcome panel at the top of the course page, with the animated
         Galton board. Leave it out of a course to show no welcome. */
      welcome: {
        kicker:   "Hey, welcome",
        headline: "Welcome to the world of statistical thinking",
        body: [
          "I am glad you are here. Statistics is not a pile of formulas to " +
          "memorise the night before the exam. It is a way of thinking about " +
          "any number that comes with uncertainty, and in engineering that is " +
          "almost every number.",
          "Watch the board. Each ball bounces left or right at random, and " +
          "nobody can tell you where a single ball will land. Yet together " +
          "they build the same shape every time. Predicting the pattern while " +
          "each individual stays unpredictable: that is what this course is about.",
        ],
        learnTitle: "Throughout this course you will learn to",
        learn: [
          { icon: "bars",    chapters: "Chapter 1",
            title: "Describe data honestly",
            text:  "Summarise measurements with the right average and the right " +
                   "spread, and notice when a single number is misleading you." },
          { icon: "dice",    chapters: "Chapter 2",
            title: "Reason about chance",
            text:  "Use the rules of probability, conditional probability and " +
                   "Bayes’ rule, and count outcomes without listing them all." },
          { icon: "bell",    chapters: "Chapters 3 and 4",
            title: "Model uncertainty",
            text:  "Describe random quantities with distributions: binomial for " +
                   "defects, Poisson for breakdowns, normal for measurement error." },
          { icon: "scale",   chapters: "Chapter 5",
            title: "Weigh risky choices",
            text:  "Use expected value and variance to compare options that carry " +
                   "both cost and risk." },
          { icon: "range",   chapters: "Chapter 6",
            title: "Estimate with confidence",
            text:  "Go from a sample to a range for the truth, and say exactly how " +
                   "sure you are." },
          { icon: "test",    chapters: "Chapter 7",
            title: "Test a claim",
            text:  "Decide whether a supplier’s figure, or a colleague’s " +
                   "hunch, stands up to the data." },
          { icon: "scatter", chapters: "Chapter 8",
            title: "Find relationships",
            text:  "Fit a line relating two quantities and report how much of the " +
                   "variation it really explains." },
        ],
        closing: "By the end of the semester I want you to be the engineer in the " +
                 "room who asks: how sure are we, and how do we know?",
      },

      /* AI course tutor (a Google Apps Script web app; code in ~/course-tutor).
         Paste its web-app URL here to show the "Ask the course tutor" panel.
         Leave url empty to hide it. */
      tutor: {
        url:  "",
        note: "Stuck on a concept, or want your working checked? The tutor answers " +
              "from the lecture notes. Sign in with your UMaT Google account. It " +
              "guides you to answers rather than doing assessed work for you.",
      },


      /* Anonymous class survey (Google Form, built by ~/course-survey).
         Same survey on both courses; its first question asks which one. */
      survey: {
        url:  "https://docs.google.com/forms/d/e/1FAIpQLSfUdI4xBtcWrKzL4N9i2nREqRnCxYgCPYqoKwMuEtq2-2ubEg/viewform",
        note: "Five minutes, and completely anonymous: a few background questions, " +
              "then the DASS-21 wellbeing scale. The answers become the dataset we " +
              "analyse in class. No names, no index numbers, and I cannot tell who " +
              "answered what. Taking part is your choice and carries no marks.",
      },


      /* Class attendance (Apps Script web app, built by ~/course-attendance).
         Paste its web-app URL here once, the same URL for every course: the app
         shows whichever class is open. Empty url hides the panel. */
      attendance: {
        url:  "https://script.google.com/macros/s/AKfycbywNseNdrz-45BaVaygSAlnzUM8sUg3Qf_P68NLypAfz3sCNFsyWQRoGr6v_Y8Wl8RAlA/exec",
        note: "Sign in during class with your UMaT Google account and the code on " +
              "the board. It only works while the class is open, and only for you.",
      },
      lectures: [
        {
          week: 1, date: "", title: "Introduction to Statistics",
          topics: ["Why statistics, and its branches", "Variables and types of data",
                   "Sampling procedures", "Levels of measurement",
                   "Measures of location, dispersion and skewness"],
          files: [{ label: "Notes (28 pp)", path: "files/lectures/prob-stats/ps361-ch1-introduction-to-statistics.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-stats/ps361-tutorial1-making-sense-of-data.pdf" }],
        },
        {
          week: 2, date: "", title: "Introduction to Probability",
          topics: ["Axioms of probability", "Conditional probability",
                   "Bayes\u2019 rule", "Counting techniques"],
          files: [{ label: "Notes (21 pp)", path: "files/lectures/prob-stats/ps361-ch2-introduction-to-probability.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-stats/ps361-tutorial2-probability.pdf" }],
        },
        {
          week: 3, date: "", title: "Random Variables and Distributions",
          topics: ["Discrete random variables", "Continuous random variables",
                   "Probability mass and density functions"],
          files: [{ label: "Notes (15 pp)", path: "files/lectures/prob-stats/ps361-ch3-random-variables-distributions.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-stats/ps361-tutorial3-random-variables.pdf" }],
        },
        {
          week: 4, date: "", title: "Special Probability Distributions",
          topics: ["Binomial and Poisson", "Normal distribution",
                   "Choosing a distribution for engineering data"],
          files: [{ label: "Notes (19 pp)", path: "files/lectures/prob-stats/ps361-ch4-special-probability-distributions.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-stats/ps361-tutorial4-special-distributions.pdf" }],
        },
        {
          week: 5, date: "", title: "Mathematical Expectation",
          topics: ["Expectation of a function", "Variance and covariance"],
          files: [{ label: "Notes (11 pp)", path: "files/lectures/prob-stats/ps361-ch5-mathematical-expectation.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-stats/ps361-tutorial5-mathematical-expectation.pdf" }],
        },
        {
          week: 6, date: "", title: "Introduction to Estimation",
          topics: ["Point estimation", "Interval estimation",
                   "Confidence interval for a population proportion"],
          files: [{ label: "Notes (9 pp)", path: "files/lectures/prob-stats/ps361-ch6-introduction-to-estimation.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-stats/ps361-tutorial6-estimation.pdf" }],
        },
        {
          week: 7, date: "", title: "Tests of Hypotheses and Significance",
          topics: ["Tests on a single population mean", "Variance unknown",
                   "Tests on a population proportion",
                   "Difference between two population means"],
          files: [{ label: "Notes (10 pp)", path: "files/lectures/prob-stats/ps361-ch7-tests-of-hypotheses.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-stats/ps361-tutorial7-hypothesis-tests.pdf" }],
        },
        {
          week: 8, date: "", title: "Regression and Correlation Analysis",
          topics: ["The regression model", "Least squares estimation",
                   "Correlation"],
          files: [{ label: "Notes (12 pp)", path: "files/lectures/prob-stats/ps361-ch8-regression-and-correlation.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-stats/ps361-tutorial8-regression-correlation.pdf" }],
        },
      ],

      assignments: [
        {
          id: "A1", title: "Sampling in your field",
          due: "2026-10-26", dueTime: "04:00", points: 20,
          description: "One page, handwritten, on how sampling is used in your own " +
            "programme. Your technique and sample size depend on your index number, " +
            "so read the brief before you start. Two steps: upload a photograph of " +
            "your page by the deadline, then hand in the paper at the first class " +
            "afterwards. Both are required.",
          files: [
            { label: "Assignment brief (2 pp)", path: "files/assignments/prob-stats/ps361-assignment1-sampling.pdf" },
          ],
        },
        {
          id: "A2", title: "Probability and random variables",
          due: "2026-11-11", dueTime: "23:59",
          description: "Four questions on Chapters 2 and 3: counting, Bayes\u2019 rule, " +
            "a discrete mass function and a continuous density. Handwritten, at most " +
            "two sides. Every number in it depends on the last digit of your index " +
            "number, so work out your four assigned values before you start. Two " +
            "steps, as in Assignment 1: upload a photograph by the deadline, using the " +
            "same form, then hand in the paper at the first class afterwards. Both " +
            "are required.",
          files: [
            { label: "Assignment brief (3 pp)", path: "files/assignments/prob-stats/ps361-assignment2-probability.pdf" },
          ],
        },
      ],

      resources: [
        { title: "Quiz eligibility list",
          note:  "Who may sit for the mid-semester quiz on Wednesday 25 or Friday 27 " +
                 "November 2026: every student with at " +
                 "least one recorded class session up to 23 November 2026. Index " +
                 "numbers only, no names. Open the file for your own programme and " +
                 "find your number. If it is not there, see me at the next lecture " +
                 "and bring whatever evidence you have; do not leave it until the day " +
                 "of the quiz.",
          files: [
            { label: "Civil Engineering, CV (93)",                      path: "files/resources/prob-stats/eligibility/ps361-quiz-eligibility-cv.pdf" },
            { label: "Geomatic Engineering, GM (81)",                   path: "files/resources/prob-stats/eligibility/ps361-quiz-eligibility-gm.pdf" },
            { label: "Geological Engineering, GL (122)",                path: "files/resources/prob-stats/eligibility/ps361-quiz-eligibility-gl.pdf" },
            { label: "Environmental and Safety Engineering, ES (81)",   path: "files/resources/prob-stats/eligibility/ps361-quiz-eligibility-es.pdf" },
            { label: "Electrical and Electronic Engineering, EL (136)", path: "files/resources/prob-stats/eligibility/ps361-quiz-eligibility-el.pdf" },
            { label: "Mechanical Engineering, MC (127)",                path: "files/resources/prob-stats/eligibility/ps361-quiz-eligibility-mc.pdf" },
            { label: "Computer Science and Engineering, CE (118)",      path: "files/resources/prob-stats/eligibility/ps361-quiz-eligibility-ce.pdf" },
            { label: "All seven programmes in one file (758)",          path: "files/resources/prob-stats/eligibility/ps361-quiz-eligibility-all-programmes.pdf" },
          ] },
        { title: "How to sign attendance",
          note:  "One page: the five steps, what the screen looks like, and how to fix " +
                 "the usual problem of being signed in to a personal Gmail instead of " +
                 "your university account.",
          path:  "files/resources/attendance/attendance-student-guide.pdf" },
        { title: "Complete lecture notes",
          note:  "All eight chapters in one file, 131 pages, 5.8 MB. The chapter " +
                 "files above are smaller if you are on mobile data.",
          path:  "files/lectures/prob-stats/ps361-full-lecture-notes.pdf" },
        { title: "Standard normal (z) table",
          note:  "Two pages, z from -3.99 to 3.99 in steps of 0.01, five decimal " +
                 "places. Values are the area to the LEFT of z. This is the same " +
                 "table you are given in the examination, so practise with it rather " +
                 "than with a calculator function.",
          path:  "files/resources/tables/standard-normal-table.pdf" },
        { title: "Past examination questions",
          note:  "End-of-semester papers from 2023 to 2026, newest first. Question " +
                 "papers only, no answers. In 2026 the class sat two papers, one " +
                 "for CE/EL/MC and one for GM/CV/ES/GL; try both.",
          files: [
            { label: "April 2026, CE/EL/MC (10 pp)",    path: "files/resources/prob-stats/ps361-exam-2026-april-ce-el-mc.pdf" },
            { label: "April 2026, GM/CV/ES/GL (10 pp)", path: "files/resources/prob-stats/ps361-exam-2026-april-gm-cv-es-gl.pdf" },
            { label: "April 2025 (10 pp)",              path: "files/resources/prob-stats/ps361-exam-2025-april.pdf" },
            { label: "April 2024 (9 pp)",               path: "files/resources/prob-stats/ps361-exam-2024-april.pdf" },
            { label: "April 2023 (8 pp)",               path: "files/resources/prob-stats/ps361-exam-2023-april.pdf" },
          ] },
      ],

      /* Coursework projects. Same fields as assignments. */
      projects: [
        {
          id: "P1", title: "Poster project: one question, one poster",
          due: "2026-12-07", dueTime: "09:00", points: 100,
          description: "One project for the whole course, presented as a poster in " +
            "the week of Monday 7 to Friday 11 December 2026; your slot will be " +
            "announced in class. Groups of five or six take one question from their " +
            "own field and answer it with the statistics of this course: the data " +
            "and how it was sampled, a description with a figure, a distribution " +
            "argued from the mechanism, a confidence interval, one pre-specified " +
            "test, a fitted relationship, and what the data cannot support. A1 " +
            "poster, printed or hand drawn, both marked the same. There is no " +
            "written report: the poster and your answers at it are the assessment.",
          files: [
            { label: "Project brief (3 pp)", path: "files/assignments/prob-stats/ps361-poster-project.pdf" },
            { label: "Example poster, A1 (1 p, 150 KB)", path: "files/assignments/prob-stats/ps361-poster-example.pdf" },
          ],
        },
      ],

      /* Results. READ SECTION 8 AT THE BOTTOM OF THIS FILE FIRST.
         Put a link to a private, signed-in lookup here.
         Never put marks in this file: everything in it is public. */
      results: {
        url:  "",
        note: "",
      },

      /* Housekeeping notes shown near the top of the course page. */
      instructions: [
        "Group projects are open. You choose the question and collect your own data; " +
        "read the full brief before forming a group.",
        "Groups of five or six. Every member presents, and every member should be " +
        "able to explain any part of the work.",
        "Minimum 30 observations. Submit the data you actually collected, not a tidy " +
        "invention: made-up data is usually obvious because it behaves too well.",
      ],

      submission: null,
    },

    {
      id:      "prob-theory",
      code:    "MF 281",
      title:   "Probability Theory",
      term:    "First Semester, 2026/2027",
      level:   "EDIT ME: e.g. Second year",
      active:  true,
      current: true,
      description:
        "Probability done properly: not a set of formulas to apply, but a small " +
        "set of axioms and the machinery that follows from them. We start with the " +
        "language of sets and counting, state the axioms, and build conditional " +
        "probability, random variables, the standard distributions and expectation " +
        "on top of them. By the end you should be able to set a problem up from " +
        "first principles rather than hunting for the formula that fits.",
      meetingTimes: "EDIT ME: days and times",
      location:     "EDIT ME: room",

      /* Class attendance (Apps Script web app, built by ~/course-attendance).
         Paste its web-app URL here once, the same URL for every course: the app
         shows whichever class is open. Empty url hides the panel. */
      attendance: {
        url:  "https://script.google.com/macros/s/AKfycbywNseNdrz-45BaVaygSAlnzUM8sUg3Qf_P68NLypAfz3sCNFsyWQRoGr6v_Y8Wl8RAlA/exec",
        note: "Sign in during class with your UMaT Google account and the code on " +
              "the board. It only works while the class is open, and only for you.",
      },
      lectures: [
        {
          week: 1, date: "", title: "Sets, functions and counting",
          topics: ["Events as sets, and the operations on them",
                   "De Morgan's laws, proved and used",
                   "Partitions, Cartesian products, functions and indicators",
                   "Counting: the counting principle, permutations, combinations, partitions",
                   "Inclusion and exclusion"],
          files: [{ label: "Notes (8 pp)", path: "files/lectures/prob-theory/mf281-week1-sets-and-counting.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-theory/mf281-tutorial1-sets-and-counting.pdf" }],
        },
        {
          week: 2, date: "", title: "The axioms of probability",
          topics: ["The probability space, and what a sigma-algebra is for",
                   "Kolmogorov's three axioms",
                   "Complement, monotonicity and the addition rule, derived",
                   "The union bound",
                   "Infinite and continuous sample spaces",
                   "Why probability zero is not impossibility"],
          files: [{ label: "Notes (7 pp)", path: "files/lectures/prob-theory/mf281-week2-axioms.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-theory/mf281-tutorial2-axioms.pdf" }],
        },
        {
          week: 3, date: "", title: "Conditional probability and Bayes' rule",
          topics: ["Conditioning as a new probability law",
                   "The multiplication rule, the chain rule and tree diagrams",
                   "The total probability theorem",
                   "Bayes' rule: prior, likelihood and posterior",
                   "Why a positive test can mislead, and the prosecutor's fallacy"],
          files: [{ label: "Notes (7 pp)", path: "files/lectures/prob-theory/mf281-week3-conditional-and-bayes.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-theory/mf281-tutorial3-conditional-and-bayes.pdf" }],
        },
        {
          week: 4, date: "", title: "Independence",
          topics: ["Independence of two events, and why it is not disjointness",
                   "Independence of complements",
                   "Pairwise against mutual independence, with a counterexample",
                   "Conditional independence",
                   "Independent trials",
                   "Reliability of series, parallel and mixed systems"],
          files: [{ label: "Notes (6 pp)", path: "files/lectures/prob-theory/mf281-week4-independence.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-theory/mf281-tutorial4-independence.pdf" }],
        },
        {
          week: 5, date: "", title: "Discrete random variables",
          topics: ["Random variables as functions on the sample space",
                   "Probability mass functions, and checking one is valid",
                   "Cumulative distribution functions, and reading intervals off them",
                   "Functions of a random variable",
                   "Indicators, and a first look at the binomial and geometric"],
          files: [{ label: "Notes (6 pp)", path: "files/lectures/prob-theory/mf281-week5-discrete-random-variables.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-theory/mf281-tutorial5-discrete-random-variables.pdf" }],
        },
        {
          week: 6, date: "", title: "The standard discrete distributions",
          topics: ["Choosing a distribution from the mechanism",
                   "Bernoulli and binomial",
                   "Geometric, memorylessness, and the negative binomial",
                   "Poisson, and why it is the law of many small chances",
                   "Hypergeometric: sampling without replacement",
                   "Three ways to choose wrongly"],
          files: [{ label: "Notes (7 pp)", path: "files/lectures/prob-theory/mf281-week6-standard-discrete.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-theory/mf281-tutorial6-standard-discrete.pdf" }],
        },
        {
          week: 7, date: "", title: "Expectation, moments and the generating function",
          topics: ["Expected value, and what it does not mean",
                   "Expectation of a function, and linearity without independence",
                   "Variance, standard deviation and their properties",
                   "Raw and central moments, skewness and kurtosis",
                   "The moment generating function, and recovering E(X^r) from it",
                   "Mean, variance and MGF of every Week 6 distribution, derived"],
          files: [{ label: "Notes (9 pp)", path: "files/lectures/prob-theory/mf281-week7-expectation-and-moments.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-theory/mf281-tutorial7-expectation-and-moments.pdf" }],
        },
        {
          week: 8, date: "", title: "Several discrete random variables",
          topics: ["Joint and marginal mass functions",
                   "Conditional distributions",
                   "Independence of random variables",
                   "Covariance and correlation, and why zero covariance is not independence",
                   "The variance of a sum when the terms are dependent",
                   "Sums of independent variables, by convolution or generating functions"],
          files: [{ label: "Notes (6 pp)", path: "files/lectures/prob-theory/mf281-week8-several-random-variables.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-theory/mf281-tutorial8-several-random-variables.pdf" }],
        },
        {
          week: 9, date: "", title: "Continuous random variables",
          topics: ["Densities, and why a point has probability zero",
                   "Cumulative distribution functions",
                   "Expectation and variance in the continuous case"],
          files: [{ label: "Notes (5 pp)", path: "files/lectures/prob-theory/mf281-week9-continuous-random-variables.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-theory/mf281-tutorial9-continuous-random-variables.pdf" }],
        },
        {
          week: 10, date: "", title: "The standard continuous distributions",
          topics: ["Uniform and exponential",
                   "The memoryless property",
                   "Normal and the standard normal",
                   "Gamma, and where it comes from"],
          files: [{ label: "Notes (6 pp)", path: "files/lectures/prob-theory/mf281-week10-standard-continuous.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-theory/mf281-tutorial10-standard-continuous.pdf" }],
        },
        {
          week: 11, date: "", title: "Derived distributions",
          topics: ["Functions of a continuous random variable",
                   "The distribution of a monotone function",
                   "Sums, and convolution"],
          files: [{ label: "Notes (5 pp)", path: "files/lectures/prob-theory/mf281-week11-derived-distributions.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-theory/mf281-tutorial11-derived-distributions.pdf" }],
        },
        {
          week: 12, date: "", title: "Bounds and limits",
          topics: ["Markov and Chebyshev inequalities",
                   "The weak law of large numbers",
                   "The central limit theorem, and a proof sketch by generating functions",
                   "Why the normal keeps appearing"],
          files: [{ label: "Notes (6 pp)", path: "files/lectures/prob-theory/mf281-week12-bounds-and-limits.pdf" },
                  { label: "Tutorial sheet (3 pp)", path: "files/tutorials/prob-theory/mf281-tutorial12-bounds-and-limits.pdf" }],
        },
      ],
      assignments: [],
      resources: [
        { title: "Quiz eligibility list",
          note:  "Who may sit for the quiz: every student with at " +
                 "least one recorded class session up to 23 November 2026. Index " +
                 "numbers only, no names. If your number is not there, see me at the " +
                 "next lecture and bring whatever evidence you have; do not leave it " +
                 "until the day of the quiz.",
          path:  "files/resources/prob-theory/mf281-quiz-eligibility.pdf" },
        { title: "How to sign attendance",
          note:  "One page: the five steps, what the screen looks like, and how to fix " +
                 "the usual problem of being signed in to a personal Gmail instead of " +
                 "your university account.",
          path:  "files/resources/attendance/attendance-student-guide.pdf" },
        { title: "Standard normal (z) table",
          note:  "Two pages, z from -3.99 to 3.99 in steps of 0.01, five decimal " +
                 "places. Values are the area to the LEFT of z. This is the same " +
                 "table you are given in the examination, so practise with it rather " +
                 "than with a calculator function.",
          path:  "files/resources/tables/standard-normal-table.pdf" },
      ],
      /* Coursework projects. Same fields as assignments. */
      projects: [
        // {
        //   id: "P1", title: "Group project",
        //   due: "2026-11-14", dueTime: "23:59", points: 30,
        //   description: "What the project asks for, and how groups are formed.",
        //   files: [{ label: "Project brief", path: "files/assignments/<course>/P1-brief.pdf" }],
        // },
      ],

      /* Results. READ SECTION 8 AT THE BOTTOM OF THIS FILE FIRST.
         Put a link to a private, signed-in lookup here.
         Never put marks in this file: everything in it is public. */
      results: {
        url:  "",
        note: "",
      },

      /* Housekeeping notes shown near the top of the course page. */
      instructions: [],

      submission: null,
    },

    {
      id:      "stat-thinking-ds",
      code:    "",                       // no course code yet
      title:   "Statistical Thinking for Data Science",
      term:    "First Semester, 2026/2027",
      level:   "EDIT ME: e.g. Fourth year",
      active:  true,
      current: true,
      description:
        "Data is easy to collect and easy to misread. This course is about the " +
        "thinking that turns a dataset into a defensible conclusion: asking a " +
        "question the data can actually answer, understanding where the numbers " +
        "came from, describing and picturing them honestly, and saying how much " +
        "of what you see could be chance. We work through probability, " +
        "estimation, testing, regression and Bayesian reasoning, and finish on " +
        "a real dataset that the class collects itself.",
      meetingTimes: "EDIT ME: days and times",
      location:     "EDIT ME: room",

      /* Anonymous class survey (Google Form, built by ~/course-survey).
         Same survey on both courses; its first question asks which one. */
      survey: {
        url:  "https://docs.google.com/forms/d/e/1FAIpQLSfUdI4xBtcWrKzL4N9i2nREqRnCxYgCPYqoKwMuEtq2-2ubEg/viewform",
        note: "Five minutes, and completely anonymous: a few background questions, " +
              "then the DASS-21 wellbeing scale. The answers become the dataset we " +
              "analyse in class. No names, no index numbers, and I cannot tell who " +
              "answered what. Taking part is your choice and carries no marks.",
      },

      /* Class attendance (Apps Script web app, built by ~/course-attendance).
         Paste its web-app URL here once, the same URL for every course: the app
         shows whichever class is open. Empty url hides the panel. */
      attendance: {
        url:  "https://script.google.com/macros/s/AKfycbywNseNdrz-45BaVaygSAlnzUM8sUg3Qf_P68NLypAfz3sCNFsyWQRoGr6v_Y8Wl8RAlA/exec",
        note: "Sign in during class with your UMaT Google account and the code on " +
              "the board. It only works while the class is open, and only for you.",
      },
      lectures: [
        {
          week: 1, date: "", title: "What data science is, and what statistics adds to it",
          topics: ["Where data science came from, and what it is not",
                   "The questions data can answer, and the ones it cannot",
                   "Why statistical thinking is the part that keeps you honest"],
          files: [{ label: "Notes (6 pp)", path: "files/lectures/stat-thinking/sts-week1-introduction-to-data-science.pdf" },
                  { label: "Tutorial sheet (2 pp)", path: "files/tutorials/stat-thinking/sts-tutorial1-what-data-science-is.pdf" }],
        },
        {
          week: 2, date: "", title: "Turning a vague question into an answerable one",
          topics: ["From a question to a measurable quantity",
                   "Units of observation, variables and levels of measurement",
                   "Deciding what would count as an answer before you look"],
          files: [{ label: "Notes (8 pp)", path: "files/lectures/stat-thinking/sts-week2-answerable-questions.pdf" },
                  { label: "Tutorial sheet (2 pp)", path: "files/tutorials/stat-thinking/sts-tutorial2-answerable-questions.pdf" }],
        },
        {
          week: 3, date: "", title: "Where the data came from",
          topics: ["Sampling designs, and what each one can support",
                   "Observational data against experiments",
                   "Selection bias, non-response and missing data",
                   "Reading a data dictionary before trusting a dataset"],
          files: [{ label: "Notes (12 pp)", path: "files/lectures/stat-thinking/sts-week3-where-the-data-came-from.pdf" },
                  { label: "Tutorial sheet (2 pp)", path: "files/tutorials/stat-thinking/sts-tutorial3-where-the-data-came-from.pdf" }],
        },
        {
          week: 4, date: "", title: "Describing one variable honestly",
          topics: ["Distributions, shape, and what an average hides",
                   "Robust summaries and outliers",
                   "Variation as the thing to explain, not noise to hide"],
          files: [{ label: "Notes (10 pp)", path: "files/lectures/stat-thinking/sts-week4-describing-one-variable.pdf" },
                  { label: "Tutorial sheet (2 pp)", path: "files/tutorials/stat-thinking/sts-tutorial4-describing-one-variable.pdf" }],
        },
        {
          week: 5, date: "", title: "Describing relationships",
          topics: ["Two-way tables and conditional distributions",
                   "Covariance, correlation, and what correlation misses",
                   "Confounding, and why association is not cause"],
          files: [{ label: "Notes (9 pp)", path: "files/lectures/stat-thinking/sts-week5-describing-relationships.pdf" },
                  { label: "Tutorial sheet (2 pp)", path: "files/tutorials/stat-thinking/sts-tutorial5-describing-relationships.pdf" }],
        },
        {
          week: 6, date: "", title: "Pictures that argue, and pictures that lie",
          topics: ["Every graph is a comparison: choose the comparison first",
                   "Picking a chart for the question, not for decoration",
                   "Axes, scales, and the usual ways graphs mislead",
                   "Dashboards: what belongs on one, and what does not"],
          files: [{ label: "Notes (8 pp)", path: "files/lectures/stat-thinking/sts-week6-pictures-that-argue.pdf" },
                  { label: "Tutorial sheet (2 pp)", path: "files/tutorials/stat-thinking/sts-tutorial6-pictures-that-argue.pdf" }],
        },
        {
          week: 7, date: "", title: "Probability as a language for uncertainty",
          topics: ["Sample spaces, events and the axioms, briefly",
                   "Random variables and the distributions worth knowing",
                   "Simulation, when algebra gets hard"],
          files: [{ label: "Notes (7 pp)", path: "files/lectures/stat-thinking/sts-week7-probability-language.pdf" },
                  { label: "Tutorial sheet (2 pp)", path: "files/tutorials/stat-thinking/sts-tutorial7-probability-language.pdf" }],
        },
        {
          week: 8, date: "", title: "Conditional probability and Bayes\u2019 rule",
          topics: ["Conditioning and independence, and the mistakes made with both",
                   "Bayes\u2019 rule, and why a positive test can mean little",
                   "Base rates, false positives and screening decisions"],
          files: [{ label: "Notes (6 pp)", path: "files/lectures/stat-thinking/sts-week8-conditional-probability-bayes.pdf" }],
        },
        {
          week: 9, date: "", title: "From a sample to a claim",
          topics: ["Sampling distributions and standard error",
                   "Confidence intervals, and what the confidence refers to",
                   "The bootstrap, when no formula exists"],
          files: [{ label: "Notes (6 pp)", path: "files/lectures/stat-thinking/sts-week9-from-sample-to-claim.pdf" }],
        },
        {
          week: 10, date: "", title: "Testing claims, and the trouble with p-values",
          topics: ["Hypothesis tests as a decision rule under uncertainty",
                   "What a p-value is, and the things it is not",
                   "Multiple comparisons, p-hacking, and saying so in advance",
                   "Effect size against statistical significance"],
          files: [{ label: "Notes (6 pp)", path: "files/lectures/stat-thinking/sts-week10-testing-claims.pdf" }],
        },
        {
          week: 11, date: "", title: "Regression and prediction",
          topics: ["Fitting and reading a linear model",
                   "Several predictors, and what adjustment means",
                   "Residuals and model checking",
                   "Prediction and explanation are two different jobs"],
          files: [{ label: "Notes (6 pp)", path: "files/lectures/stat-thinking/sts-week11-regression-and-prediction.pdf" }],
        },
        {
          week: 12, date: "", title: "Bayesian thinking, and our own data",
          topics: ["Probability as a statement of belief",
                   "Priors, updating, and reporting what you believe afterwards",
                   "Case study: the class wellbeing survey, from questionnaire to conclusion",
                   "Reliability, structure and regression on data we collected ourselves"],
          files: [{ label: "Notes (6 pp)", path: "files/lectures/stat-thinking/sts-week12-bayesian-thinking.pdf" }],
        },
      ],
      assignments: [
        {
          id: "A1", title: "Questions, provenance and one variable",
          due: "2026-11-06", dueTime: "23:59", points: 50,
          description: "Weeks 1 to 4. Provenance and measurement: who collected the " +
            "data, who is missing from it, and what that costs you; turning vague " +
            "questions into answerable ones; then a full description of one variable " +
            "from twenty pH readings, including the outlier rule. Part C is half a " +
            "page, handwritten, on a dataset in your own programme.",
          files: [
            { label: "Assignment brief (2 pp)", path: "files/assignments/stat-thinking/sts-assignment1-questions-provenance.pdf" },
          ],
        },
        {
          id: "A2", title: "Relationships, pictures and probability",
          due: "2026-11-20", dueTime: "23:59", points: 50,
          description: "Weeks 4 to 7. A two-way table with risk difference, risk " +
            "ratio and odds ratio; a correlation computed by hand and what one " +
            "outlier does to it; three misleading figures to diagnose and redraw; " +
            "and choosing between the binomial, Poisson and normal distributions by " +
            "the mechanism rather than the shape.",
          files: [
            { label: "Assignment brief (2 pp)", path: "files/assignments/stat-thinking/sts-assignment2-relationships-probability.pdf" },
          ],
        },
        {
          id: "A3", title: "Inference, models and honest limits",
          due: "2026-12-18", dueTime: "23:59", points: 50,
          description: "Weeks 8 to 12. A screening calculation by formula and by " +
            "natural frequencies; a confidence interval and the sample size to halve " +
            "it; a two-site safety comparison with an effect size, an interval and a " +
            "p-value; a regression read from summary statistics; and a Bayesian " +
            "update. Part C is the limits paragraph, handwritten.",
          files: [
            { label: "Assignment brief (2 pp)", path: "files/assignments/stat-thinking/sts-assignment3-inference-models.pdf" },
          ],
        },
        {
          id: "FP", title: "Final project: the whole chain, in twelve minutes",
          due: "2026-12-07", dueTime: "09:00", points: 100,
          description: "Presentations run Monday 7 to Friday 11 December 2026; your " +
            "group\u2019s slot within that week will be announced in class, and your " +
            "slides, data, code and memo are uploaded before your own session. " +
            "A twelve minute presentation, in groups of three or four, " +
            "taking one real question from start to finish and showing how every " +
            "stage of the course was used to answer it: the question, where the data " +
            "came from, the description, the figure, the interval, the claim, the " +
            "model, and what your data cannot support. Twelve minutes of talk and " +
            "five of questions, both assessed. Every member answers at least one " +
            "question.",
          files: [
            { label: "Project brief (3 pp)", path: "files/assignments/stat-thinking/sts-final-project.pdf" },
          ],
        },
      ],
      resources: [
        { title: "Quiz eligibility list",
          note:  "Who may sit for the quiz: every student with at " +
                 "least one recorded class session up to 23 November 2026. Index " +
                 "numbers only, no names. If your number is not there, see me at the " +
                 "next lecture and bring whatever evidence you have; do not leave it " +
                 "until the day of the quiz.",
          path:  "files/resources/stat-thinking-ds/stat-thinking-ds-quiz-eligibility.pdf" },
        { title: "How to sign attendance",
          note:  "One page: the five steps, what the screen looks like, and how to fix " +
                 "the usual problem of being signed in to a personal Gmail instead of " +
                 "your university account.",
          path:  "files/resources/attendance/attendance-student-guide.pdf" },
        { title: "Standard normal (z) table",
          note:  "Two pages, z from -3.99 to 3.99 in steps of 0.01, five decimal " +
                 "places. Values are the area to the LEFT of z. This is the same " +
                 "table you are given in the examination, so practise with it rather " +
                 "than with a calculator function.",
          path:  "files/resources/tables/standard-normal-table.pdf" },
        { title: "OpenIntro Statistics",
          note:  "Free textbook under a Creative Commons licence, and the closest " +
                 "match to this course. Download it in week one.",
          url:   "https://www.openintro.org/book/os/" },
        { title: "ModernDive: Statistical Inference via Data Science",
          note:  "Free online book teaching these ideas through R.",
          url:   "https://moderndive.com/" },
        { title: "R for Data Science",
          note:  "Free online. The practical half: importing, tidying and plotting data.",
          url:   "https://r4ds.hadley.nz/" },
        { title: "Fundamentals of Data Visualization",
          note:  "Free online. Read it before you draw the charts for your project.",
          url:   "https://clauswilke.com/dataviz/" },
        { title: "Seeing Theory",
          note:  "Probability and inference as animations you can play with, for " +
                 "when the algebra is not landing.",
          url:   "https://seeing-theory.brown.edu/" },
        { title: "Think Stats",
          note:  "Free online. The same statistics in Python, if you prefer it to R.",
          url:   "https://allendowney.github.io/ThinkStats/" },
      ],
      /* Coursework projects. Same fields as assignments. */
      projects: [],

      /* Results. READ SECTION 8 AT THE BOTTOM OF THIS FILE FIRST.
         Put a link to a private, signed-in lookup here.
         Never put marks in this file: everything in it is public. */
      results: {
        url:  "",
        note: "",
      },

      /* Housekeeping notes shown near the top of the course page. */
      instructions: [],

      submission: null,
    },

    {
      id:     "time-series",
      code:   "EDIT ME: e.g. STAT 412",
      title:  "Time Series Analysis",
      term:   "EDIT ME: e.g. Semester 2, 2026/2027",
      level:  "EDIT ME: e.g. Final year / MSc",
      active: true,
      description:  "EDIT ME: what this course covers.",
      meetingTimes: "EDIT ME: days and times",
      location:     "EDIT ME: room",
      lectures: [],
      assignments: [],
      resources: [],
      /* Coursework projects. Same fields as assignments. */
      projects: [
        // {
        //   id: "P1", title: "Group project",
        //   due: "2026-11-14", dueTime: "23:59", points: 30,
        //   description: "What the project asks for, and how groups are formed.",
        //   files: [{ label: "Project brief", path: "files/assignments/<course>/P1-brief.pdf" }],
        // },
      ],

      /* Results. READ SECTION 8 AT THE BOTTOM OF THIS FILE FIRST.
         Put a link to a private, signed-in lookup here.
         Never put marks in this file: everything in it is public. */
      results: {
        url:  "",
        note: "",
      },

      /* Housekeeping notes shown near the top of the course page. */
      instructions: [],

      submission: null,
    },

  ],

  /* ======================================================================
     4. RESEARCH
     ----------------------------------------------------------------------
     "status" controls the label on each entry. Use one of:
        "published"  "accepted"  "under review"  "preprint"  "in preparation"
     "url" links out (journal page, arXiv). "pdf" is a file you uploaded.

     BEFORE UPLOADING A PDF: for a published paper you usually may post the
     accepted manuscript, but NOT the publisher's typeset version. Check the
     journal's policy on sherpa.ac.uk/romeo if you are unsure.
     ====================================================================== */
  research: {
    summary:
      "My work runs in two directions. The first is distribution theory: " +
      "deriving new families of probability distributions, establishing their " +
      "mathematical properties, and testing how well maximum likelihood " +
      "recovers their parameters in simulation. The second is applied " +
      "biostatistics in Ghana, where those models meet real data on malaria " +
      "burden, air quality, cancer survival and mental health.",

    interests: [
      "New families of probability distributions",
      "Maximum likelihood estimation and regression models",
      "Monte Carlo simulation studies of estimator performance",
      "Applied biostatistics and public health in Ghana",
      "Survival and competing-risks analysis",
    ],

    // Taken from your CV (ABDULZEID YEN ANAFO_Resume.pdf), newest first.
    // NOTE: the CV writes your name both as "Anafo, Y. A." and "Anafo, A. Y.".
    // Normalised to A. Y. Anafo here; correct it if the other is right.
    /* Verified against ORCID 0000-0002-9399-8839 and Crossref,
       September 2026. Every entry carries a resolvable DOI except the
       last, which is not indexed anywhere I could find.
       Author lists come from the publisher record, with his name
       normalised to A. Y. Anafo (publishers spell it four ways). */
    papers: [

      {
        title:   "Aimee, an AI-powered HIV prevention and sexual and " +
                 "reproductive health intervention for adolescent girls and " +
                 "young women in South Africa: Design, pilot study methods, and " +
                 "feasibility",
        authors: "A. Spyrelis, S. Frade, S. Cooper, S. Morris, S. Smedinghoff, " +
                 "A. Y. Anafo, P. Potsane, C. Sokhela, S. Stafford, D. Rech, R. " +
                 "Mendonca, N. Maricich, K. Gupta, H. Lee, Y. Richard, P. " +
                 "Isabelli, J. Ratevosian, B. Segal, M. Sundaram and N. Mtshali",
        venue:   "VeriXiv",
        year:    2026, status: "preprint",
        url:     "https://doi.org/10.12688/verixiv.3679.1", pdf: "",
      },

      {
        title:   "Ambient particulate matter pollution and lung function among " +
                 "informal transport workers in Ghana",
        authors: "E. Akyeampong, M. Opoku-Mireku, B. Owusu, E. Ashun, A. Y. " +
                 "Anafo, A. Alvin Arnold Adjei, I. K. Agbenyezi, P. Dinko, A. A. " +
                 "Arthur and B. D. Boluwatife",
        venue:   "Scientific Reports, 16(1), 21465",
        year:    2026, status: "published",
        url:     "https://doi.org/10.1038/s41598-026-51982-1", pdf: "",
      },

      {
        title:   "Competing-risk Prognostic Modelling of Breast Cancer-specific " +
                 "Mortality in Ghana: Stability Selection, Internal Validation, " +
                 "and Risk Stratification",
        authors: "E. M. Baah, S. Bosson-Amedenu and A. Y. Anafo",
        venue:   "Asian Journal of Probability and Statistics, 28(7), 118-134",
        year:    2026, status: "published",
        url:     "https://doi.org/10.9734/ajpas/2026/v28i7921", pdf: "",
      },

      {
        title:   "Lagged climatic drivers of malaria incidence severity and " +
                 "mortality using SEM and SHAP hybrid modelling in Ghana",
        authors: "S. Bosson-Amedenu and A. Y. Anafo",
        venue:   "Discover Public Health, 23(1), 813",
        year:    2026, status: "published",
        url:     "https://doi.org/10.1186/s12982-026-02163-y", pdf: "",
      },

      {
        title:   "Malaria incidence, severity and mortality in children under " +
                 "five in Ghana: evidence from generalised additive models",
        authors: "S. Bosson-Amedenu, F. Eyiah-Bediako and A. Y. Anafo",
        venue:   "BMC Public Health, 26(1), 653",
        year:    2026, status: "published",
        url:     "https://doi.org/10.1186/s12889-025-25931-y", pdf: "",
      },

      {
        title:   "Phase-specific climatic sensitivities of under-five malaria in " +
                 "Ghana using epidemic modelling, NB-GAMs and SHAP " +
                 "explainability",
        authors: "E. M. Baah, S. Bosson-Amedenu, A. Y. Anafo, F. H. Adams and D. " +
                 "Y. Kparib",
        venue:   "Scientific Reports",
        year:    2026, status: "published",
        url:     "https://doi.org/10.1038/s41598-026-64032-7", pdf: "",
      },

      {
        title:   "Evaluating malaria burden in children under-five and " +
                 "intervention outcomes in Tarkwa-Nsuaem municipality",
        authors: "A. Y. Anafo, S. Bosson-Amedenu, V. U. Gmayinaam, A. Enock, S. " +
                 "Ocloo and J. Acquah",
        venue:   "BMC Infectious Diseases, 25(1), 294",
        year:    2025, status: "published",
        url:     "https://doi.org/10.1186/s12879-025-10705-z", pdf: "",
      },

      {
        title:   "Modeling Regional Trends in Caesarean Births across Ghana's " +
                 "Former Ten Regions over a Decade",
        authors: "S. Bosson-Amedenu, A. Y. Anafo, A. Ouerfelli and N. Ouerfelli",
        venue:   "Asian Journal of Pregnancy and Childbirth, 8(1), 505-526",
        year:    2025, status: "published",
        url:     "https://doi.org/10.9734/ajpcb/2025/v8i1186", pdf: "",
      },

      {
        title:   "Modified alpha power transformed Topp-Leone family of " +
                 "distributions with applications and regression",
        authors: "S. K. Ocloo, A. Y. Anafo and S. Nasiru",
        venue:   "Scientific African, 30, e02993",
        year:    2025, status: "published",
        url:     "https://doi.org/10.1016/j.sciaf.2025.e02993", pdf: "",
      },

      {
        title:   "Predicting depression among men who have sex with men in Ghana " +
                 "using machine learning algorithms",
        authors: "A. Y. Anafo, L. E. Nelson, L. Wilton, V. U. Gmayinaam and S. " +
                 "Ocloo",
        venue:   "PLOS Mental Health, 2(11), e0000485",
        year:    2025, status: "published",
        url:     "https://doi.org/10.1371/journal.pmen.0000485", pdf: "",
      },

      {
        title:   "Risk Stratification of Breast Cancer Metastasis: A Predictive " +
                 "Modelling Framework Using Clinical and Hormonal Receptor Data " +
                 "in a Ghanaian Cohort",
        authors: "A. Y. Anafo, S. Bosson-Amedenu, E. Ayitey, V. U. Gmayinaam, J. " +
                 "Acquah, S. Ocloo, S. B. Boateng and A. M. Baidoo",
        venue:   "Research Square",
        year:    2025, status: "preprint",
        url:     "https://doi.org/10.21203/rs.3.rs-6671298/v1", pdf: "",
      },

      {
        title:   "Application of Stacked Ensemble Techniques for Classifying " +
                 "Recurrent Head and Neck Squamous Cell Carcinoma Prognosis",
        authors: "J. Acquah, D. K. Owusu and A. Y. Anafo",
        venue:   "Asian Journal of Research in Computer Science, 17(4), 77-94",
        year:    2024, status: "published",
        url:     "https://doi.org/10.9734/ajrcos/2024/v17i4431", pdf: "",
      },

      {
        title:   "Covariate level stratification assessment of mortalities due " +
                 "to competing risks and breast cancer in Ghana",
        authors: "J. Acquah, S. Bosson-Amedenu, F. Eyiah-Bediako and A. Y. Anafo",
        venue:   "Scientific African, 23, e02060",
        year:    2024, status: "published",
        url:     "https://doi.org/10.1016/j.sciaf.2024.e02060", pdf: "",
      },

      {
        title:   "Examining Cesarean Section Rates in Ghana’s 10 Regions Over a " +
                 "Decade a Comprehensive National Investigation",
        authors: "S. Bosson-Amedenu, A. Y. Anafo, A. Ouerfelli and N. Ouerfelli",
        venue:   "BioMed Research International, 2024(1), 3774435",
        year:    2024, status: "published",
        url:     "https://doi.org/10.1155/2024/3774435", pdf: "",
      },

      {
        title:   "Malaria Projections: Simulating between Simple Forecast Models " +
                 "And  Multi-Model Ensemble",
        authors: "S. Bosson-Amedenu, T. Oduro-Okyireh, A. Y. Anafo and A. " +
                 "Constance Mensah",
        venue:   "SSRN",
        year:    2024, status: "preprint",
        url:     "https://doi.org/10.2139/ssrn.4703162", pdf: "",
      },

      {
        title:   "Mathematical Approaches to Understanding Prostate Cancer " +
                 "Progression: A Compartmental Modeling Study in Ghana",
        authors: "S. Bosson-Amedenu, E. Ayitey and A. Y. Anafo",
        venue:   "Research Square",
        year:    2024, status: "preprint",
        url:     "https://doi.org/10.21203/rs.3.rs-5282657/v1", pdf: "",
      },

      {
        title:   "New Weighted Burr XII Distribution: Statistical Properties, " +
                 "Applications, and Regression",
        authors: "A. Y. Anafo, S. K. Ocloo and S. Nasiru",
        venue:   "International Journal of Mathematics and Mathematical " +
                 "Sciences, 2024, 1-14",
        year:    2024, status: "published",
        url:     "https://doi.org/10.1155/2024/4098771", pdf: "",
      },

      {
        title:   "An Extension of the Chen Distribution: Properties, Simulation " +
                 "Study and Applications to Data",
        authors: "J. Acquah, B. Odoi, A. Y. Anafo and B. Senyea",
        venue:   "Asian Journal of Probability and Statistics, 23(4), 26-42",
        year:    2023, status: "published",
        url:     "https://doi.org/10.9734/ajpas/2023/v23i4510", pdf: "",
      },

      {
        title:   "The Modified Extended Chen Distribution: Properties and " +
                 "Application to Rainfall Data",
        authors: "A. Y. Anafo, L. Brew and S. Nasiru",
        venue:   "Applied Mathematics & Information Sciences, 16(5), 711-728",
        year:    2022, status: "published",
        url:     "https://doi.org/10.18576/AMIS/160506", pdf: "",
      },

      {
        title:   "The Equilibrium Renewal Burr XII Distribution: Properties and " +
                 "Applications",
        authors: "A. Y. Anafo, L. Brew and S. Nasiru",
        venue:   "Asian Journal of Probability and Statistics, 18-40",
        year:    2021, status: "published",
        url:     "https://doi.org/10.9734/AJPAS/2021/V15I230349", pdf: "",
      },

      {
        title:   "The Generalized Ampadu-G Family of Distributions: Properties, " +
                 "Applications and Characterizations",
        authors: "C. B. Ampadu and A. Y. Anafo",
        venue:   "Earthline Journal of Mathematical Sciences, 139-167",
        year:    2020, status: "published",
        url:     "https://doi.org/10.34198/ejms.4120.139167", pdf: "",
      },

      {
        title:   "Maximum Likelihood Estimation in an Alpha-Power Transformation " +
                 "of the Ampadu-Type",
        authors: "C. B. Ampadu and A. Y. Anafo",
        venue:   "Annals of Biostatistics & Biometric Applications, 2(4)",
        year:    2019, status: "published",
        url:     "https://doi.org/10.33552/ABBA.2019.02.000541", pdf: "",
      },

      {
        title:   "The New rT - X Family of Distributions: Some Properties with " +
                 "Applications",
        authors: "C. B. Ampadu and A. Y. Anafo",
        venue:   "Earthline Journal of Mathematical Sciences, 409-432",
        year:    2019, status: "published",
        url:     "https://doi.org/10.34198/ejms.2219.409432", pdf: "",
      },

      {
        title:   "Logit Gudermannian distribution: properties, regression " +
                 "and applications",
        authors: "A. Y. Anafo, O. Selasi and H. M. Napari",
        venue:   "Journal of Statistical Modelling: Theory and Applications",
        year:    2024, status: "published",
        url:     "",   // no DOI found online - add one if you have it
        pdf:     "",
      },

    ],

    /* Doctoral thesis, shown under its own heading. */
    thesis: {
      title:   "Development of the Modified Extended Chen and Equilibrium " +
               "Renewal Burr XII Distributions Using the Burr\u2013Hatke " +
               "Differential Equation",
      authors: "A. Y. Anafo",
      venue:   "PhD thesis, University of Mines and Technology, Tarkwa",
      year:    2022,
      status:  "thesis",
      pdf:     "files/papers/anafo-phd-thesis-2022.pdf",
      note:    "Develops two new univariate continuous distributions from the " +
               "Burr\u2013Hatke differential equation and the equilibrium " +
               "renewal process, derives their statistical properties, and " +
               "compares maximum likelihood against ordinary and weighted least " +
               "squares by Monte Carlo simulation. Bias and root mean square " +
               "error fall as the sample size grows, indicating consistent and " +
               "asymptotically unbiased estimators. Both distributions fit real " +
               "meteorological and health science data well.",
    },

    /* Ongoing / recently completed projects, shown under their own heading.
       Same fields as papers. */
    /* Project repositories. The depression study that used to sit here is
       now published (PLOS Mental Health, 2025) and has moved up to papers. */
    ongoing: [
      {
        title:  "Characterisation of air pollutants from singeing sites in Ghana",
        status: "completed",
        url:    "https://github.com/Zeidyen/Ghana-singeing-air-quality",
        note:   "Field study under the NIH GHES award. Code and analysis on GitHub.",
      },
      {
        title:  "Assessing the impact of seasonal malaria chemoprevention on " +
                "older age groups in Northern Ghana",
        status: "completed",
        url:    "https://github.com/Zeidyen/SMC-Malaria-Ghana-Project",
        note:   "Code and analysis on GitHub.",
      },
    ],
  },


  /* ======================================================================
     5. DEFAULT SUBMISSION INSTRUCTIONS
     Used by every course unless that course sets its own "submission".
     ====================================================================== */
  submission: {
    method: "Online submission link",

    // EDIT ME: paste your submission link here (Google Form, Microsoft Form,
    // Moodle assignment, Dropbox File Request - anything that accepts uploads).
    // Until this is filled in, the course page tells students it is coming.
    url: "",

    // Not for submitting work. Shown as the address for problems only.
    email: "ayanafo@umat.edu.gh",

    steps: [
      "Write your full name, index number and the assignment number at the top of the first page.",
      "Save your work as a single PDF named  INDEXNUMBER_SURNAME_A1.pdf",
      "Open the submission link on this page and upload the file there.",
      "Check that you see the confirmation screen. If you do not, your work was not received.",
    ],

    // Shown under the submission button.
    problems: "Do not email your work: it will not be marked. If the link " +
              "will not load, or you cannot upload before the deadline, email " +
              "me and say what went wrong.",

    latePolicy:
      "Late submissions lose 10% per day and are not accepted more than three " +
      "days after the deadline, except with prior written permission.",
  },

  /* ======================================================================
     8. A NOTE ABOUT RESULTS

     This website is PUBLIC. Every file in it, this one included, can be read
     by anyone with the address, and GitHub keeps a copy of everything you
     have ever pushed even after you delete it.

     A static site cannot keep a secret. If marks were stored here, a lookup
     box asking for an index number would not protect them: the whole table
     would already be in the page, and anyone could read it by viewing source.
     Index numbers are not passwords either - they are printed on class lists
     and shared freely between students.

     So: never put marks, grades or student names anywhere in this repository.

     Put results behind a sign-in instead, and paste that link into the
     "results.url" field of each course above. Options, cheapest first:
       - Google Sheets shared with "anyone at umat.edu.gh can view", filtered
         per student with a Google Apps Script web app
       - Your university's LMS gradebook
       - A Google Form that emails each student their own result
     ====================================================================== */
};
