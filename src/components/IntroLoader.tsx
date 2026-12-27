import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function IntroLoader() {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1350)
    return () => window.clearTimeout(timer)
  }, [])
  return <AnimatePresence>
    {visible && <motion.div className="intro-loader" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: .55 } }}>
      <motion.div className="loader-mark" initial={{ scale: .7, rotate: -18 }} animate={{ scale: 1, rotate: 0 }} transition={{ duration: .65, ease: 'easeOut' }}>SS</motion.div>
      <div className="loader-word">SURAJ SINGH<span>/DEV</span></div>
      <div className="loader-track"><motion.div initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 1.05, ease: 'easeInOut' }}/></div>
      <span className="loader-caption">INITIALIZING EXPERIENCE</span>
    </motion.div>}
  </AnimatePresence>
}
