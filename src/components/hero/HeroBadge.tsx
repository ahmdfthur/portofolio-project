import { motion } from "framer-motion";
import Badge from "../common/Badge";
import { fadeUp } from "../../animations/variants";

export default function HeroBadge() {
  return (
    <motion.div variants={fadeUp}>
      <Badge>
        🚀 Available for IT Support & Web Development
      </Badge>
    </motion.div>
  );
}