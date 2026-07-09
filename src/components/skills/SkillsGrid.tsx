import skills from "../../data/skills";
import SkillCard from "./SkillCard";

export default function SkillsGrid() {
  return (
    <div className="space-y-20">
      {skills.map((category) => (
        <div key={category.category}>
          <h3
            className="
              mb-8
              text-3xl
              font-bold
            "
          >
            {category.category}
          </h3>

          <div
            className="
              grid
              gap-8
              md:grid-cols-2
            "
          >
            {category.items.map((skill) => (
              <SkillCard
                key={skill.name}
                name={skill.name}
                level={skill.level}
                color={skill.color}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}