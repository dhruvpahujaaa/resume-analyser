import { motion } from 'framer-motion'

/**
 * SuggestionsList Component
 * 
 * Displays improvement suggestions based on the mock analysis.
 * Each suggestion has an icon and animates in with a stagger effect.
 */
function SuggestionsList({ suggestions, ratingText, darkMode }) {
    // Animation variants for staggered children
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                type: 'spring',
                stiffness: 100
            }
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="glass"
            style={{
                width: '100%',
                borderRadius: '1.5rem',
                padding: '1.5rem 2rem',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)'
            }}
        >
            {/* Section Header */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.4 }}
                    style={{
                        width: '2.5rem',
                        height: '2.5rem',
                        borderRadius: '0.75rem',
                        background: 'linear-gradient(to bottom right, #22d3ee, #3b82f6)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 6px -1px rgba(59, 130, 246, 0.3)',
                        flexShrink: 0
                    }}
                >
                    <svg style={{ width: '1.25rem', height: '1.25rem', color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                </motion.div>

                <div>
                    <h3 style={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        color: darkMode ? '#f1f5f9' : '#1e293b',
                        margin: 0
                    }}>
                        {ratingText} Here's how you can improve your resume:
                    </h3>
                    <p style={{
                        fontSize: '0.875rem',
                        color: darkMode ? '#94a3b8' : '#64748b',
                        marginTop: '0.25rem'
                    }}>
                        Suggestions to boost your resume score
                    </p>
                </div>
            </div>

            {/* Suggestions List */}
            <motion.ul
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
                {suggestions.map((suggestion) => (
                    <motion.li
                        key={suggestion.id}
                        variants={itemVariants}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '0.75rem',
                            borderRadius: '0.75rem',
                            transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = darkMode
                                ? 'rgba(14, 165, 233, 0.1)'
                                : 'rgba(14, 165, 233, 0.05)'
                            e.currentTarget.style.paddingLeft = '1.25rem'
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent'
                            e.currentTarget.style.paddingLeft = '0.75rem'
                        }}
                    >
                        {/* Checkmark Icon */}
                        <motion.div
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            style={{
                                width: '1.5rem',
                                height: '1.5rem',
                                borderRadius: '50%',
                                background: 'linear-gradient(to bottom right, #22d3ee, #3b82f6)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                boxShadow: '0 2px 4px rgba(59, 130, 246, 0.3)'
                            }}
                        >
                            <svg style={{ width: '0.875rem', height: '0.875rem', color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        </motion.div>

                        {/* Suggestion Text */}
                        <p style={{
                            flex: 1,
                            color: darkMode ? '#e2e8f0' : '#334155',
                            fontWeight: 500,
                            margin: 0
                        }}>
                            {suggestion.text}
                        </p>
                    </motion.li>
                ))}
            </motion.ul>

            {/* Additional Tips */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                style={{
                    marginTop: '1.5rem',
                    paddingTop: '1.5rem',
                    borderTop: darkMode ? '1px solid #334155' : '1px solid #e2e8f0'
                }}
            >
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.875rem',
                    color: darkMode ? '#94a3b8' : '#64748b'
                }}>
                    <svg style={{ width: '1rem', height: '1rem', color: '#f59e0b' }} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    <span>
                        Pro tip: Tailor your resume for each job application for best results.
                    </span>
                </div>
            </motion.div>
        </motion.div>
    )
}

export default SuggestionsList
