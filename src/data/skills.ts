const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React", level: 90, color: "#61DAFB" },
      { name: "TypeScript", level: 88, color: "#3178C6" },
      { name: "Tailwind CSS", level: 92, color: "#06B6D4" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Laravel", level: 85, color: "#FF2D20" },
      { name: "Node.js", level: 80, color: "#68A063" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MySQL", level: 86, color: "#4479A1" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", level: 88, color: "#F05032" },
      { name: "GitHub", level: 90, color: "#ffffff" },
      { name: "VS Code", level: 95, color: "#007ACC" },
    ],
  },
] as const;

export default skills;