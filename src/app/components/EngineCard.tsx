import { Link } from "react-router";
import { motion } from "motion/react";
import { engines } from "../data";
import { display, serif } from "../ui";

export function EngineCard({ e }: { e: (typeof engines)[number] }) {
  return (
    <motion.div whileHover={{ y: -10 }} transition={{ type: "spring", stiffness: 260, damping: 18 }} className="h-full">
      <Link
        to={`/engines#${e.key}`}
        className="group relative block aspect-[3/5] h-full w-full overflow-hidden rounded-3xl bg-[#000509] text-[#F7F7F7]"
      >
        <img src={e.photo} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#000509] via-[#000509]/30 to-transparent" />
        <span className={`${display} absolute left-5 top-5 text-3xl`}>{e.n}</span>
        <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
          <h3 className={`${display} break-words text-[clamp(1.9rem,2.4vw,2.8rem)] !leading-[0.95]`}>{e.name}</h3>
          <p className={`${serif} mt-3 text-xl`}>{e.line}</p>
          <p className="mt-2 text-base font-medium leading-snug opacity-90">{e.body}</p>
        </div>
      </Link>
    </motion.div>
  );
}
