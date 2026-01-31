import { motion } from 'framer-motion'

/**
 * FilePreview Component
 * 
 * Displays the uploaded file name with a PDF icon
 * and an animated score badge showing the resume score.
 */
function FilePreview({ fileName, score, darkMode }) {
    // Determine badge color based on score
    const getBadgeColor = () => {
        if (score >= 80) return 'linear-gradient(to bottom right, #34d399, #10b981)'
        if (score >= 60) return 'linear-gradient(to bottom right, #22d3ee, #3b82f6)'
        return 'linear-gradient(to bottom right, #fbbf24, #f97316)'
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="glass"
            style={{
                width: '100%',
                borderRadius: '1.5rem',
                padding: '1.25rem 1.5rem',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)'
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {/* PDF Icon with Score Badge */}
                <div style={{ position: 'relative', flexShrink: 0 }}>
                    {/* PDF File Icon */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                        style={{
                            width: '3.5rem',
                            height: '4rem',
                            background: 'linear-gradient(to bottom right, #ef4444, #dc2626)',
                            borderRadius: '0.5rem',
                            boxShadow: '0 10px 15px -3px rgba(239, 68, 68, 0.3)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            position: 'relative',
                            overflow: 'hidden'
                        }}
                    >
                        {/* PDF text */}
                        <span style={{
                            position: 'relative',
                            zIndex: 10,
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            color: 'white',
                            letterSpacing: '0.05em'
                        }}>
                            PDF
                        </span>
                    </motion.div>

                    {/* Score Badge */}
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 300, delay: 0.4 }}
                        style={{
                            position: 'absolute',
                            top: '-0.5rem',
                            left: '-0.5rem',
                            width: '2.5rem',
                            height: '2.5rem',
                            background: getBadgeColor(),
                            borderRadius: '50%',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: darkMode ? '2px solid #334155' : '2px solid white'
                        }}
                    >
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'white' }}>
                            {score}
                        </span>
                    </motion.div>
                </div>

                {/* File Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                    <motion.p
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        style={{
                            fontWeight: 600,
                            color: darkMode ? '#f1f5f9' : '#1e293b',
                            fontSize: '1.125rem',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        {fileName || 'Resume.pdf'}
                    </motion.p>

                    {/* Success indicator */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 300, delay: 0.6 }}
                            style={{
                                width: '1.25rem',
                                height: '1.25rem',
                                background: 'linear-gradient(to bottom right, #34d399, #10b981)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 2px 4px rgba(16, 185, 129, 0.3)'
                            }}
                        >
                            <svg style={{ width: '0.75rem', height: '0.75rem', color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                        </motion.div>
                        <span style={{ fontSize: '0.875rem', fontWeight: 500, color: '#10b981' }}>
                            Analysis Complete
                        </span>
                    </motion.div>
                </div>

                {/* Score Circle - Desktop only */}
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.5 }}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '5rem',
                        height: '5rem',
                        position: 'relative'
                    }}
                >
                    <svg style={{ transform: 'rotate(-90deg)', width: '5rem', height: '5rem' }}>
                        {/* Background circle */}
                        <circle
                            cx="40"
                            cy="40"
                            r="34"
                            stroke={darkMode ? '#334155' : '#e2e8f0'}
                            strokeWidth="6"
                            fill="none"
                        />
                        {/* Progress circle */}
                        <motion.circle
                            cx="40"
                            cy="40"
                            r="34"
                            stroke="url(#scoreGradient)"
                            strokeWidth="6"
                            fill="none"
                            strokeLinecap="round"
                            initial={{ strokeDasharray: '214 214', strokeDashoffset: 214 }}
                            animate={{ strokeDashoffset: 214 - (214 * score) / 100 }}
                            transition={{ duration: 1.5, ease: 'easeOut', delay: 0.6 }}
                        />
                        <defs>
                            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#06b6d4" />
                                <stop offset="100%" stopColor="#8b5cf6" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <div style={{ position: 'absolute', textAlign: 'center' }}>
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                            style={{
                                fontSize: '1.25rem',
                                fontWeight: 700,
                                background: 'linear-gradient(to right, #06b6d4, #8b5cf6)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent'
                            }}
                        >
                            {score}
                        </motion.span>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    )
}

export default FilePreview
