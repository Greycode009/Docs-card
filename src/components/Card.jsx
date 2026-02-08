import React from "react";
import { FaRegFileAlt } from "react-icons/fa";
import { IoArrowDownCircleSharp } from "react-icons/io5";
import { IoCloseCircleSharp } from "react-icons/io5";
import { motion, scale } from "motion/react";
const Card = ({ data, reference }) => {
  const tagColors = {
    green: "bg-green-600",
    red: "bg-red-600",
    purple: "bg-purple-600",
    blue: "bg-blue-600",
    yellow: "bg-yellow-600",
  };
  const tagColorClass = tagColors[data.tag.tagColor];

  return (
    <motion.div
      drag
      dragConstraints={reference}
      whileDrag={{ scale: 1.2, boxShadow: `0px 0px 20px ${data.tag.tagColor}`}}
      dragElastic={0.5}
      dragTransition={{
        bounceStiffness: 200,
        bounceDamping: 10,
      }}
      className=" relative h-70 w-60  bg-zinc-600/60 rounded-4xl overflow-hidden"
    >
      <div className="p-6">
        <FaRegFileAlt color="white" />
        <p className="my-6 font-semibold text-white/70 leaning-tight text-sm">
          {data.description}
        </p>
      </div>
      <div className="absolute bottom-0 w-full">
        <div className="footer text-white/70 flex justify-between  h-12 w-full font-semibold text px-6">
          {data.filesize}
          <span className="mt-1">
            {data.close ? (
              <IoCloseCircleSharp />
            ) : (
              <IoArrowDownCircleSharp size={20} />
            )}
          </span>
        </div>
        {data.tag.isOpen && (
          <div
            className={`tag h-12 ${tagColorClass} flex items-center justify-center font-semibold`}
          >
            {data.tag.title}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default Card;
