"use client";
import { motion } from "framer-motion";
import { Link } from "react-scroll";


const PricingPlanDropdown = ({ singleData, setCategory, category }) => {

  const dataWithChildren = [
    {
      name: "Compute",
      children: ["Shared CPU", "Dedicated CPU", "Kubernetes"],
    },
    {
      name: "Storage",
      children: ["Block Storage", "Archive Storage"],
    },
    {
      name: "Database",
      children: ["MySQL", "PostGreSQL"],
    },
    {
      name: "Networking",
      children: ["Load Balancer"],
    },
  ];

  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: "easeInOut" },
    },
  };

  return (
    <motion.div
      className="flex flex-col justify-center items-start gap-3 mx-6"
      initial="hidden"
      animate="visible"
      variants={listVariants}
    >
      {dataWithChildren.map((item, index) =>
        singleData?.name === item?.name ? (
          <motion.div
            key={index}
            className="flex flex-col gap-2"
            variants={itemVariants}
          >
            {item?.children?.map((child, i) => (
              <div key={i} className="cursor-pointer link-hover-effect">
                <Link
                  className="text-sm"
                  to={child}
                  smooth={true}
                  duration={500}
                  spy={true}
                  offset={-100}
                  activeClass="text-primary"
                  onClick={() => {
                    setCategory(child);
                  
                  }}
                >
                  <span className="mx-3 text-sm">|</span>
                  {child}
                </Link>
              </div>
            ))}
          </motion.div>
        ) : null
      )}
    </motion.div>
  );
};

export default PricingPlanDropdown;