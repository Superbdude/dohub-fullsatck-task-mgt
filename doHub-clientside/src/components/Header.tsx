import { motion } from "framer-motion"
import { ThemeToggle } from "./ThemeToggle"

export function Header() {
  return (
    <motion.header
      className="flex items-center justify-between p-6 bg-surface-elevated border-b border-border"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <motion.div
        className="flex items-center gap-3"
        whileHover={{ scale: 1.02 }}
      >
        <motion.div
          className="w-10 h-10 bg-gradient-accent rounded-lg flex items-center justify-center shadow-glow"
          animate={{
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <img src="/favicon.png" alt="pi" />
        </motion.div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">doHub</h1>
          <p className="text-sm text-muted-foreground">Get things done with style</p>
        </div>
      </motion.div>
      
      <ThemeToggle />
    </motion.header>
  )
}