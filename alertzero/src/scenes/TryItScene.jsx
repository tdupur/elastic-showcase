import { motion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import { useTheme } from '../context/ThemeContext'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMobileScreenButton } from '@fortawesome/free-solid-svg-icons'

const FALLBACK_DEMO_URL = 'https://elastic.navattic.com/AlertZero'

function TryItScene({ demoUrl }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const url = demoUrl || FALLBACK_DEMO_URL
  const displayUrl = url.replace(/^https?:\/\//, '')

  return (
    <div className="scene">
      <div className="max-w-5xl mx-auto w-full text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <span className={`text-eyebrow text-sm ${isDark ? 'text-elastic-teal' : 'text-elastic-blue'}`}>Try It Yourself</span>
          <h2 className={`text-headline text-4xl md:text-5xl font-extrabold mt-2 ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>
            Scan to Explore <span className="gradient-text">AlertZero</span>
          </h2>
          <p className={`text-paragraph text-base mt-3 max-w-2xl mx-auto ${isDark ? 'text-elastic-light-grey' : 'text-elastic-ink'}`}>
            Point your phone camera at the code to open the interactive AlertZero click-through demo.
          </p>
        </motion.div>

        <motion.div
          className="flex justify-center mt-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
        >
          {/* QR codes need a light quiet zone and dark modules to scan reliably, in both themes. */}
          <div className="rounded-2xl bg-white p-5 shadow-2xl" style={{ boxShadow: isDark ? '0 0 60px rgba(72,239,207,0.25)' : '0 20px 50px rgba(16,28,63,0.2)' }}>
            <QRCodeSVG
              value={url}
              size={360}
              level="M"
              bgColor="#FFFFFF"
              fgColor="#101C3F"
              marginSize={0}
              title="Scan to open the AlertZero click-through demo"
              style={{ width: 'min(46vh, 360px)', height: 'min(46vh, 360px)', display: 'block' }}
            />
          </div>
        </motion.div>

        <motion.div
          className="mt-6 flex items-center justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <FontAwesomeIcon icon={faMobileScreenButton} className={isDark ? 'text-elastic-teal' : 'text-elastic-blue'} />
          <span className={`text-xl md:text-2xl font-bold ${isDark ? 'text-white' : 'text-elastic-dark-ink'}`}>{displayUrl}</span>
        </motion.div>
      </div>
    </div>
  )
}

export default TryItScene
