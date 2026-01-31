import { motion } from 'framer-motion'

/**
 * Header Component
 * 
 * Displays the application title and description.
 * The dark mode toggle is now in the Navbar component.
 */
function Header({ darkMode }) {
    return (
        <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
                textAlign: 'center',
                width: '100%',
                paddingTop: '1rem'
            }}
        >
            {/* Main Title */}
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                style={{
                    fontSize: 'clamp(1.75rem, 5vw, 2.75rem)',
                    fontWeight: 700,
                    color: darkMode ? 'white' : '#1e293b',
                    lineHeight: 1.2,
                    margin: 0
                }}
            >
                Analyze your resume and get
                <br />
                <span style={{
                    background: 'linear-gradient(to right, #06b6d4, #3b82f6, #8b5cf6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                }}>
                    a score
                </span>{' '}
                with suggestions in seconds
            </motion.h1>

            {/* Description */}
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{
                    marginTop: '1.25rem',
                    fontSize: 'clamp(0.875rem, 2vw, 1.125rem)',
                    color: darkMode ? '#cbd5e1' : '#64748b',
                    maxWidth: '38rem',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    lineHeight: 1.6
                }}
            >
                Upload your PDF resume and see your resume score, with tips to improve—all in just a few seconds.
            </motion.p>
        </motion.header>
    )
}

export default Header
