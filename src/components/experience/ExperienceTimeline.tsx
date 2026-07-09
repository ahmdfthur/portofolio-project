import { motion } from "framer-motion";

import experience from "../../data/experience";

import ExperienceCard from "./ExperienceCard";
import TimelineLine from "./TimelineLine";

export default function ExperienceTimeline() {
  return (
    <motion.div
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.25,
          },
        },
      }}
      initial="hidden"
      whileInView="show"
      viewport={{
        once: true,
      }}
      className="relative mt-20"
    >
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
    </motion.div>
  );
}