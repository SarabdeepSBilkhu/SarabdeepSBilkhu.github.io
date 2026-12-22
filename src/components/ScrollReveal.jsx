import { motion } from 'framer-motion';

const ScrollReveal = ({ children, className = "", delay = 0, ...props }) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, delay: Math.min(delay, 0.2), ease: "easeOut" }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
