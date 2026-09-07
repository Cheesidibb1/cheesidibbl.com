import { Project } from "@/types/content";

export interface TerminalCommand {
  name: string;
  description: string;
  handler: (args: string[], context: TerminalContext) => Promise<string> | string;
  hidden?: boolean;
}

export interface TerminalContext {
  projects: Project[];
  history: string[];
  addToHistory: (command: string) => void;
}

// Command registry
export const commands: Record<string, TerminalCommand> = {
  help: {
    name: "help",
    description: "List all available commands",
    handler: () => {
      const visibleCommands = Object.values(commands).filter(cmd => !cmd.hidden);
      return `Available commands:\n${visibleCommands.map(cmd => `  ${cmd.name.padEnd(12)} - ${cmd.description}`).join("\n")}`;
    },
  },

  about: {
    name: "about",
    description: "Information about this system",
    handler: () => {
      return `CHEESIDIBBL SYSTEM v1.0.0
A digital museum of software projects, experiments, and creative work.

Built with Next.js, React, TypeScript, and Three.js.
Content-driven architecture for easy project management.

Type 'help' for available commands.
Type 'projects' to explore the project universe.`;
    },
  },

  projects: {
    name: "projects",
    description: "List all projects",
    handler: async (args, context) => {
      const projects = context.projects;
      if (projects.length === 0) {
        return "No projects found.";
      }

      return `Projects (${projects.length}):\n${projects.map((p: Project) => `  [${p.status.toUpperCase()}] ${p.title} - ${p.category}`).join("\n")}`;
    },
  },

  experiments: {
    name: "experiments",
    description: "List all experiments",
    handler: () => {
      return "Experiments system coming soon. Check back later for experimental work in progress.";
    },
  },

  timeline: {
    name: "timeline",
    description: "View project timeline",
    handler: async (args, context) => {
      const projects = context.projects;
      const timeline = [...projects].sort((a: Project, b: Project) => b.year - a.year);
      
      if (timeline.length === 0) {
        return "No timeline data available.";
      }

      return `Timeline:\n${timeline.map((p: Project) => `  ${p.year}: ${p.title}`).join("\n")}`;
    },
  },

  live: {
    name: "live",
    description: "Check live system status",
    handler: () => {
      return `Live System Status:
  Precisiweather: ONLINE
  Steam Skies: UNKNOWN
  Market AI: OFFLINE

Note: Live status tracking is simulated for demo purposes.`;
    },
  },

  github: {
    name: "github",
    description: "Open GitHub repository",
    handler: () => {
      return "Opening GitHub repository...\nhttps://github.com/cheesidibbl";
    },
  },

  contact: {
    name: "contact",
    description: "Contact information",
    handler: () => {
      return `Contact:
  Email: hello@cheesidibbl.com
  GitHub: https://github.com/cheesidibbl
  
Feel free to reach out!`;
    },
  },

  clear: {
    name: "clear",
    description: "Clear the terminal",
    handler: () => {
      return "__CLEAR__";
    },
  },

  whoami: {
    name: "whoami",
    description: "Display current user",
    handler: () => {
      return "visitor@cheesidibbl.com";
    },
  },

  system: {
    name: "system",
    description: "Display system information",
    handler: () => {
      return `System Information:
  OS: Web Browser
  Platform: ${typeof window !== "undefined" ? window.navigator.platform : "Unknown"}
  User Agent: ${typeof window !== "undefined" ? window.navigator.userAgent.substring(0, 50) + "..." : "Unknown"}
  Screen: ${typeof window !== "undefined" ? `${window.screen.width}x${window.screen.height}` : "Unknown"}
  
All systems operational.`;
    },
  },

  discover: {
    name: "discover",
    description: "Discover random projects",
    handler: async (args, context) => {
      const projects = context.projects;
      if (projects.length === 0) {
        return "No projects to discover.";
      }

      const randomProject = projects[Math.floor(Math.random() * projects.length)];
      return `Discover: ${randomProject.title}
  Category: ${randomProject.category}
  Status: ${randomProject.status}
  Description: ${randomProject.shortDescription}
  
  Visit: /projects/${randomProject.slug}`;
    },
  },

  // Hidden/fun commands
  sudo: {
    name: "sudo",
    description: "Execute command as superuser",
    hidden: true,
    handler: (args) => {
      if (args.length === 0) {
        return "sudo: missing command";
      }
      return `Nice try! But this is a simulated terminal. You're already super here. 😉`;
    },
  },

  hack: {
    name: "hack",
    description: "Attempt to hack the system",
    hidden: true,
    handler: () => {
      return `🔒 ACCESS DENIED
Nice try, but this system is secured by the power of clean code and proper architecture.
Real hackers use 'git' and 'npm'.`;
    },
  },

  matrix: {
    name: "matrix",
    description: "Enter the matrix",
    hidden: true,
    handler: () => {
      return `████████████████████████████████████████████████████████████████
█ The Matrix has you...                                            █
█ Follow the white rabbit.                                        █
█ Wake up, NEO...                                                 █
████████████████████████████████████████████████████████████████

Just kidding! This is a portfolio site, not a simulation.
But nice try! 🐇`;
    },
  },

  secret: {
    name: "secret",
    description: "Reveal a secret",
    hidden: true,
    handler: () => {
      const secrets = [
        "The best code is code you don't have to write.",
        "Dark mode is the only mode.",
        "Three.js makes everything better.",
        "TypeScript catches bugs before they bite.",
        "The answer to life, the universe, and everything is 42.",
      ];
      return `🤫 Secret: ${secrets[Math.floor(Math.random() * secrets.length)]}`;
    },
  },

  "42": {
    name: "42",
    description: "The answer to everything",
    hidden: true,
    handler: () => {
      return `42
The Answer to the Ultimate Question of Life, the Universe, and Everything.
(Don't forget your towel!)`;
    },
  },
};

export function getCommand(name: string): TerminalCommand | undefined {
  return commands[name.toLowerCase()];
}

export function getAllCommands(): TerminalCommand[] {
  return Object.values(commands);
}

export function getVisibleCommands(): TerminalCommand[] {
  return Object.values(commands).filter(cmd => !cmd.hidden);
}
