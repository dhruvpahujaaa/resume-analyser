import { motion } from 'framer-motion'

/**
 * ScoreCard Component
 * 
 * Displays the resume score with an animated progress bar
 * and the extracted keywords from the (mocked) analysis.
 */
function ScoreCard({ score, keywords, ratingText, darkMode }) {
    // Determine progress bar color based on score
    const getScoreColor = () => {
        if (score >= 80) return { from: '#10b981', to: '#059669' } // Green
        if (score >= 60) return { from: '#0ea5e9', to: '#0284c7' } // Blue
        return { from: '#f59e0b', to: '#d97706' } // Amber
    }

    const colors = getScoreColor()

    // Get text color based on score
    const getTextColor = () => {
        if (score >= 80) return '#10b981'
        if (score >= 60) return '#0ea5e9'
        return '#f59e0b'
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="glass"
            style={{
                width: '100%',
                borderRadius: '1.5rem',
                padding: '1.5rem 2rem',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)'
            }}
        >
            {/* Score Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <div>
                    <h3 style={{
                        fontSize: '1.5rem',
                        fontWeight: 700,
                        color: darkMode ? '#f1f5f9' : '#1e293b',
                        margin: 0
                    }}>
                        Resume Score
                    </h3>
                    <p style={{
                        fontSize: '0.875rem',
                        color: darkMode ? '#94a3b8' : '#64748b',
                        marginTop: '0.25rem'
                    }}>
                        Based on keyword analysis and formatting
                    </p>
                </div>

                {/* Score Display */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.4 }}
                    style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem' }}
                >
                    <span style={{ fontSize: '3rem', fontWeight: 700, color: getTextColor() }}>
                        {score}
                    </span>
                    <span style={{ fontSize: '1.25rem', color: darkMode ? '#64748b' : '#94a3b8' }}>
                        /100
                    </span>
                </motion.div>
            </div>

            {/* Animated Progress Bar */}
            <div style={{ position: 'relative', marginBottom: '2rem' }}>
                {/* Track */}
                <div style={{
                    height: '1rem',
                    background: darkMode ? '#1e293b' : '#f1f5f9',
                    borderRadius: '9999px',
                    overflow: 'hidden',
                    boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.05)'
                }}>
                    {/* Progress Fill */}
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${score}%` }}
                        transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
                        style={{
                            height: '100%',
                            borderRadius: '9999px',
                            position: 'relative',
                            overflow: 'hidden',
                            background: `linear-gradient(90deg, ${colors.from}, ${colors.to})`
                        }}
                    >
                        {/* Shine animation */}
                        <motion.div
                            animate={{ x: ['-100%', '200%'] }}
                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1, ease: 'easeInOut' }}
                            style={{
                                position: 'absolute',
                                inset: 0,
                                background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.3), transparent)'
                            }}
                        />
                    </motion.div>
                </div>

                {/* Score markers */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', padding: '0 0.25rem' }}>
                    {[0, 25, 50, 75, 100].map((mark) => (
                        <span key={mark} style={{ fontSize: '0.75rem', color: darkMode ? '#64748b' : '#94a3b8' }}>{mark}</span>
                    ))}
                </div>
            </div>

            {/* Keywords Section */}
            <div>
                <h4 style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: darkMode ? '#cbd5e1' : '#475569',
                    marginBottom: '0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}>
                    <svg style={{ width: '1rem', height: '1rem', color: '#0ea5e9' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                    Detected Keywords
                </h4>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {keywords.map((keyword, index) => (
                        <motion.span
                            key={keyword}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 + index * 0.1 }}
                            style={{
                                padding: '0.375rem 0.75rem',
                                borderRadius: '9999px',
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                color: '#0891b2',
                                background: darkMode
                                    ? 'linear-gradient(135deg, rgba(14, 165, 233, 0.2), rgba(139, 92, 246, 0.2))'
                                    : 'linear-gradient(135deg, rgba(14, 165, 233, 0.1), rgba(139, 92, 246, 0.1))',
                                border: darkMode
                                    ? '1px solid rgba(14, 165, 233, 0.4)'
                                    : '1px solid rgba(14, 165, 233, 0.2)'
                            }}
                        >
                            {keyword}
                        </motion.span>
                    ))}
                </div>
            </div>

            {/* Rating Badge */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                style={{
                    marginTop: '1.5rem',
                    paddingTop: '1.5rem',
                    borderTop: darkMode ? '1px solid #334155' : '1px solid #e2e8f0'
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 0.5, delay: 1 }}
                        style={{
                            width: '2.5rem',
                            height: '2.5rem',
                            borderRadius: '0.75rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                            background: score >= 80
                                ? 'linear-gradient(to bottom right, #34d399, #10b981)'
                                : score >= 60
                                    ? 'linear-gradient(to bottom right, #22d3ee, #3b82f6)'
                                    : 'linear-gradient(to bottom right, #fbbf24, #f97316)'
                        }}
                    >
                        {score >= 70 ? (
                            <svg style={{ width: '1.25rem', height: '1.25rem', color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        ) : (
                            <svg style={{ width: '1.25rem', height: '1.25rem', color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        )}
                    </motion.div>
                    <div>
                        <p style={{ fontWeight: 700, fontSize: '1.125rem', color: getTextColor(), margin: 0 }}>
                            {ratingText}
                        </p>
                        <p style={{ fontSize: '0.875rem', color: darkMode ? '#94a3b8' : '#64748b', marginTop: '0.125rem' }}>
                            {score >= 80
                                ? 'Your resume is well-optimized!'
                                : score >= 60
                                    ? 'Good progress, but room for improvement.'
                                    : 'Consider the suggestions below.'}
                        </p>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    )
}

export default ScoreCard
