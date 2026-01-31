import { motion } from 'framer-motion'

/**
 * Navbar Component
 * 
 * Fixed navigation bar with project branding and theme toggle.
 * Positioned at the top of the page.
 */
function Navbar({ darkMode, setDarkMode }) {
    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 50,
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                background: darkMode
                    ? 'rgba(15, 23, 42, 0.8)'
                    : 'rgba(255, 255, 255, 0.8)',
                borderBottom: darkMode
                    ? '1px solid rgba(51, 65, 85, 0.5)'
                    : '1px solid rgba(226, 232, 240, 0.8)',
                transition: 'all 0.3s ease'
            }}
        >
            <div style={{
                maxWidth: '72rem',
                marginLeft: 'auto',
                marginRight: 'auto',
                paddingLeft: '1.5rem',
                paddingRight: '1.5rem',
                paddingTop: '0.875rem',
                paddingBottom: '0.875rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
            }}>
                {/* Logo & Brand */}
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        cursor: 'pointer'
                    }}
                >
                    {/* Logo Icon */}
                    <div style={{
                        width: '2.5rem',
                        height: '2.5rem',
                        borderRadius: '0.75rem',
                        background: 'linear-gradient(135deg, #06b6d4, #3b82f6, #8b5cf6)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                    }}>
                        <svg
                            style={{ width: '1.5rem', height: '1.5rem', color: 'white' }}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                        </svg>
                    </div>

                    {/* Brand Name */}
                    <div>
                        <h1 style={{
                            fontSize: '1.25rem',
                            fontWeight: 700,
                            margin: 0,
                            background: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }}>
                            ResumeIQ
                        </h1>
                        <p style={{
                            fontSize: '0.625rem',
                            fontWeight: 500,
                            color: darkMode ? '#94a3b8' : '#64748b',
                            margin: 0,
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase'
                        }}>
                            AI Resume Analyzer
                        </p>
                    </div>
                </motion.div>

                {/* Right Side - Theme Toggle */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    {/* Theme Toggle */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setDarkMode(!darkMode)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.5rem 0.875rem',
                            borderRadius: '9999px',
                            border: 'none',
                            cursor: 'pointer',
                            background: darkMode
                                ? 'linear-gradient(135deg, #334155, #1e293b)'
                                : 'linear-gradient(135deg, #f1f5f9, #e2e8f0)',
                            boxShadow: darkMode
                                ? 'inset 0 1px 0 rgba(255,255,255,0.05), 0 2px 8px rgba(0,0,0,0.3)'
                                : 'inset 0 1px 0 rgba(255,255,255,0.8), 0 2px 8px rgba(0,0,0,0.1)',
                            transition: 'all 0.3s ease'
                        }}
                        aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                    >
                        {/* Sun Icon */}
                        <motion.div
                            animate={{
                                scale: darkMode ? 0.8 : 1,
                                opacity: darkMode ? 0.4 : 1
                            }}
                            transition={{ duration: 0.2 }}
                        >
                            <svg
                                style={{ width: '1.125rem', height: '1.125rem', color: '#f59e0b' }}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </motion.div>

                        {/* Toggle Track */}
                        <div style={{
                            position: 'relative',
                            width: '2.5rem',
                            height: '1.25rem',
                            background: darkMode
                                ? 'linear-gradient(90deg, #475569, #334155)'
                                : 'linear-gradient(90deg, #cbd5e1, #94a3b8)',
                            borderRadius: '9999px',
                            transition: 'all 0.3s ease'
                        }}>
                            <motion.div
                                animate={{ x: darkMode ? 18 : 0 }}
                                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                style={{
                                    position: 'absolute',
                                    top: '2px',
                                    left: '2px',
                                    width: '1rem',
                                    height: '1rem',
                                    background: darkMode
                                        ? 'linear-gradient(135deg, #f1f5f9, #e2e8f0)'
                                        : 'white',
                                    borderRadius: '50%',
                                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
                                }}
                            />
                        </div>

                        {/* Moon Icon */}
                        <motion.div
                            animate={{
                                scale: darkMode ? 1 : 0.8,
                                opacity: darkMode ? 1 : 0.4
                            }}
                            transition={{ duration: 0.2 }}
                        >
                            <svg
                                style={{ width: '1.125rem', height: '1.125rem', color: '#818cf8' }}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                            >
                                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                            </svg>
                        </motion.div>
                    </motion.button>
                </div>
            </div>
        </motion.nav>
    )
}

export default Navbar
