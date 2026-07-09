import experience from "../../data/experience";

import ExperienceCard from "./ExperienceCard";
import TimelineLine from "./TimelineLine";

export default function ExperienceTimeline() {
  return (
    <div className="relative mt-20">
      <TimelineLine />

      <div className="space-y-20">
        {experience.map((item, index) => (
          <ExperienceCard
            key={`${item.year}-${item.title}`}
            experience={item}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}