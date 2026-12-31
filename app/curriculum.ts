type Topic = string | [string, ...Topic[]];

export const chapters: {
  title: string;
  lesson: string;
  exercise: string;
  topics: Topic[];
}[] = [
  {
    "title": "Computing foundations",
    "lesson": "A program runs on a machine with limited time and memory. Algorithms describe the work, and data structures determine how information is stored and retrieved.",
    "exercise": "Compare finding a username in a list with looking it up in a dictionary. What happens as the list grows?",
    "topics": [
      [
        "Computer science",
        "Computational theory",
        "Algorithms",
        "Data structures",
        "Computational complexity",
        "Discrete mathematics",
        "Boolean logic"
      ],
      "Computer architecture",
      "Operating systems",
      "Computer networking",
      "Programming language theory"
    ]
  },
  {
    "title": "Software requirements",
    "lesson": "Requirements describe what people need a system to do and how well it must work. A useful requirement gives the team a way to check whether it has been met.",
    "exercise": "Write one booking requirement and one measurable speed requirement for a hotel website.",
    "topics": [
      "Requirements engineering",
      "Requirements elicitation",
      "Requirements analysis",
      "Requirements specification",
      "Requirements validation",
      "Functional requirements",
      "Non-functional requirements",
      "Requirements management"
    ]
  },
  {
    "title": "Software architecture",
    "lesson": "Architecture defines the major parts of a system and how they communicate. A process boundary can let teams deploy separately, but it also introduces network failures.",
    "exercise": "Sketch a booking system. Which parts should still work if the email service goes down?",
    "topics": [
      "Monolithic architecture",
      "Microservices architecture",
      "Client-server architecture",
      "Event-driven architecture",
      "Service-oriented architecture",
      "Distributed systems",
      "Serverless architecture",
      "Architectural patterns",
      "System design"
    ]
  },
  {
    "title": "Software design",
    "lesson": "Design assigns responsibilities to smaller pieces of code. A clear interface lets callers use a module without knowing its internal representation.",
    "exercise": "Design a Rentable interface for a bicycle and a helmet. Which methods do both need?",
    "topics": [
      "Object-oriented design",
      "Domain-driven design",
      [
        "Design patterns",
        "Creational patterns",
        "Structural patterns",
        "Behavioral patterns"
      ],
      [
        "Design principles",
        "SOLID",
        "DRY",
        "KISS",
        "YAGNI"
      ],
      "Interface design",
      "Database design",
      "Modular design"
    ]
  },
  {
    "title": "Software construction",
    "lesson": "Construction turns a design into working code. Functions package behavior, while objects can keep related state and behavior together.",
    "exercise": "Implement hourly_rate() for two rental classes. Calculate the total by calling the same method on each object.",
    "topics": [
      [
        "Programming fundamentals",
        "Variables",
        "Data types",
        "Operators",
        "Control flow",
        "Functions",
        "Exception handling"
      ],
      [
        "Programming paradigms",
        "Procedural programming",
        [
          "Object-oriented programming",
          "Encapsulation",
          "Abstraction",
          "Inheritance",
          "Polymorphism"
        ],
        "Functional programming",
        "Declarative programming",
        "Reactive programming",
        "Concurrent programming"
      ],
      "Debugging",
      "Code optimization",
      "Refactoring",
      "Code documentation"
    ]
  },
  {
    "title": "Software development specializations",
    "lesson": "Different platforms impose different constraints. A web interface must handle varied browsers, while an embedded controller may have only a few kilobytes of memory.",
    "exercise": "Trace a form submission from the browser to the database. Label each responsibility.",
    "topics": [
      [
        "Web development",
        "Front-end development",
        "Back-end development",
        "Full-stack development"
      ],
      [
        "Mobile development",
        "iOS development",
        "Android development",
        "Cross-platform development"
      ],
      "Desktop development",
      "Game development",
      "Embedded systems",
      "Systems programming",
      "Cloud computing",
      "Artificial intelligence engineering",
      "Machine learning engineering",
      "Data engineering",
      "Robotics engineering"
    ]
  },
  {
    "title": "Data management",
    "lesson": "Data models define relationships and constraints. For example, a reservation can refer to a room by ID so that updating the room description changes one record.",
    "exercise": "Model guests, rooms and bookings. Which information must survive a server restart?",
    "topics": [
      [
        "Database management systems",
        "Relational databases",
        "Document databases",
        "Graph databases",
        "Key-value databases",
        "Vector databases"
      ],
      "Data modeling",
      "Database normalization",
      "Query languages",
      "Data persistence",
      "Data migration",
      "Caching",
      "Data pipelines",
      "Backup and recovery"
    ]
  },
  {
    "title": "Software testing",
    "lesson": "A test compares observed behavior with an expectation. A unit test isolates a small piece of logic, while an integration test checks how components work together.",
    "exercise": "Write a test for returning a loan twice. Check both the exception and the final loan status.",
    "topics": [
      "Unit testing",
      "Integration testing",
      "System testing",
      "Acceptance testing",
      "Regression testing",
      "Performance testing",
      "Security testing",
      "End-to-end testing",
      "Test automation",
      "Test-driven development (TDD)",
      "Behavior-driven development (BDD)"
    ]
  },
  {
    "title": "Software operations",
    "lesson": "Operations covers releasing and running software. Monitoring helps a team notice when users experience errors or slow responses after a deployment.",
    "exercise": "Choose two signals that would tell you a release broke the checkout flow.",
    "topics": [
      "DevOps",
      "DevSecOps",
      "Site reliability engineering",
      "Continuous integration",
      "Continuous delivery",
      "Continuous deployment",
      "Infrastructure as code",
      "Containerization",
      "Virtualization",
      "Container orchestration",
      "Monitoring and observability",
      "Incident management"
    ]
  },
  {
    "title": "Software security",
    "lesson": "Authentication establishes identity. Authorization determines which actions that identity may perform. A server must check permissions even when an interface hides restricted actions.",
    "exercise": "List what a guest, a signed-in member and a manager may do in a household app.",
    "topics": [
      "Application security",
      "Network security",
      "Cryptography",
      "Authentication",
      "Authorization",
      "Identity and access management",
      "Secure software development",
      "Vulnerability assessment",
      "Penetration testing",
      "Threat modeling",
      "Security auditing"
    ]
  },
  {
    "title": "Software maintenance",
    "lesson": "Software continues to change after release. Corrective work fixes a defect, while adaptive work keeps the system running in a changing environment.",
    "exercise": "Classify a browser compatibility update, a calculation fix and a readability refactor.",
    "topics": [
      "Corrective maintenance",
      "Adaptive maintenance",
      "Perfective maintenance",
      "Preventive maintenance",
      "Technical debt management",
      "Legacy system modernization",
      "Reverse engineering",
      "Software reengineering",
      "Dependency management"
    ]
  },
  {
    "title": "Software configuration management",
    "lesson": "Source code, dependency versions and environment settings all affect a build. Tracking them makes it easier to reproduce a release.",
    "exercise": "Identify the commit, runtime version and lockfile needed to rebuild a project.",
    "topics": [
      "Version control",
      "Branching strategies",
      "Release management",
      "Build automation",
      "Change management",
      "Environment management",
      "Artifact management"
    ]
  },
  {
    "title": "Software engineering management",
    "lesson": "A team has limited time and people. Identifying dependencies and risks early helps the team decide what can realistically ship.",
    "exercise": "Plan a five-day website project. Which work can start before the client sends photos?",
    "topics": [
      "Project management",
      "Resource allocation",
      "Risk management",
      "Cost estimation",
      "Time estimation",
      "Capacity planning",
      "Product management",
      "Technical leadership",
      "Engineering metrics",
      "Team management"
    ]
  },
  {
    "title": "Software engineering processes",
    "lesson": "A process organizes how a team plans, builds and evaluates changes. Short iterations let feedback from one version inform the next.",
    "exercise": "Split a booking feature into three increments that a client could try separately.",
    "topics": [
      "Software development life cycle (SDLC)",
      "Waterfall model",
      [
        "Agile development",
        "Scrum",
        "Kanban",
        "Extreme programming"
      ],
      "Spiral model",
      "Iterative development",
      "Incremental development",
      "Rapid application development",
      "Prototyping"
    ]
  },
  {
    "title": "Software quality",
    "lesson": "Quality has several dimensions. A page can load quickly yet remain unusable to someone who navigates with a keyboard.",
    "exercise": "Navigate a contact form without a mouse. Check focus order, labels and error messages.",
    "topics": [
      "Reliability",
      "Maintainability",
      "Scalability",
      "Availability",
      "Performance",
      "Usability",
      "Accessibility",
      "Portability",
      "Interoperability",
      "Fault tolerance",
      "Quality assurance"
    ]
  },
  {
    "title": "Software engineering economics",
    "lesson": "A technical choice has costs beyond the initial build. Hosting, support and future changes all contribute to the total cost of ownership.",
    "exercise": "Compare building a booking tool with subscribing to one. Estimate the first year of each option.",
    "topics": [
      "Cost-benefit analysis",
      "Return on investment",
      "Opportunity cost",
      "Technical debt economics",
      "Build-versus-buy analysis",
      "Software licensing",
      "Development productivity",
      "Total cost of ownership"
    ]
  },
  {
    "title": "Professional practice",
    "lesson": "Engineers make decisions that affect other people. Clear communication and documentation help others understand the consequences and maintain the work.",
    "exercise": "Write a short handoff note explaining what a contact form stores, who can read it and when it is deleted.",
    "topics": [
      "Engineering ethics",
      "Intellectual property",
      "Data privacy",
      "Regulatory compliance",
      "Technical communication",
      "Technical documentation",
      "Collaboration",
      "Professional standards"
    ]
  }
];

export type { Topic };
