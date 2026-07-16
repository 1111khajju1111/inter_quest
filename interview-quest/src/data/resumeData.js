// Each round shows two resumes; the player must pick the stronger one.
export const resumeRounds = [
  {
    id: 1,
    resumeA: {
      title: 'Resume A',
      bullets: [
        'Built a full-stack todo app with React + Node (link to GitHub, live demo)',
        'Reduced API response time by 40% by adding caching (measured with load tests)',
        'Led a 3-person team for college hackathon, placed 2nd out of 40 teams',
      ],
    },
    resumeB: {
      title: 'Resume B',
      bullets: [
        'Proficient in Java, Python, C++, HTML, CSS, JS, React, Node, Docker, AWS, ML',
        'Hard worker, fast learner, team player, passionate about technology',
        'Did some projects in college related to web development',
      ],
    },
    correct: 'A',
    successMessage: '✅ HR actually kept reading! Specific, measurable, and proven.',
    failMessage: '❌ Too many skills... where\'s the proof? Buzzwords don\'t get callbacks.',
  },
  {
    id: 2,
    resumeA: {
      title: 'Resume A',
      bullets: [
        'Responsible for various tasks in the software department',
        'Worked on some backend stuff and helped with bugs sometimes',
        'Familiar with a lot of programming languages',
      ],
    },
    resumeB: {
      title: 'Resume B',
      bullets: [
        'Designed a REST API serving 10k+ daily requests for a campus marketplace app',
        'Fixed 25+ bugs in a legacy Django codebase, cutting crash reports by 60%',
        'Mentored 4 juniors on Git workflows during open-source club sessions',
      ],
    },
    correct: 'B',
    successMessage: '✅ Numbers talk! Recruiters love concrete impact.',
    failMessage: '❌ "Some backend stuff" is not a bullet point HR remembers.',
  },
  {
    id: 3,
    resumeA: {
      title: 'Resume A',
      bullets: [
        'Objective: To obtain a challenging position in a reputed organization',
        'Good communication skills and leadership qualities',
        'Interested in learning new technologies',
      ],
    },
    resumeB: {
      title: 'Resume B',
      bullets: [
        'Built a CNN image classifier reaching 94% accuracy on CIFAR-10 (PyTorch)',
        'Automated CI/CD pipeline with GitHub Actions, cutting deploy time from 20m to 3m',
        'Wrote 12 technical blog posts on DSA with 5k+ combined reads',
      ],
    },
    correct: 'B',
    successMessage: '✅ Real projects with real metrics beat a vague "objective" every time.',
    failMessage: '❌ Generic objectives are the first thing HR skips past.',
  },
];
