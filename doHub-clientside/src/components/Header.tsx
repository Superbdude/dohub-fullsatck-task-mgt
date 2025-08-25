import { motion } from "framer-motion"
import { LogoutButton } from "./LogoutButton"
import AuthService from "@/services/auth"
import { useEffect, useState } from "react"
import { User } from "@/types/auth"
import { ThemeToggle } from "./ThemeToggle"

export function Header() {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Check if user is authenticated and get user info
    const authState = AuthService.getAuthState()
    if (authState.isAuthenticated) {
      setUser(authState.user)
    }
  }, [])

  return (
    <motion.header
      className="flex items-center justify-between p-4 md:p-6 bg-surface-elevated border-b border-border"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <motion.div
        className="flex items-center gap-3"
        whileHover={{ scale: 1.02 }}
      >
        <motion.div
          className="w-8 h-8 md:w-10 md:h-10 bg-gradient-accent rounded-lg flex items-center justify-center shadow-glow"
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
          <h1 className="text-xl md:text-2xl font-bold text-foreground">doHub</h1>
          <p className="text-xs md:text-sm text-muted-foreground">Get things done with style</p>
        </div>
      </motion.div>
      
      <div className="flex items-center gap-4">
        {user && <LogoutButton user={user} />}
        <ThemeToggle />
      </div>
    </motion.header>
  )
}