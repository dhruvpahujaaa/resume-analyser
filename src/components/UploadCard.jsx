import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * UploadCard Component
 * 
 * Handles file upload via drag & drop or file browser.
 * Shows loading state during analysis.
 * Validates that only PDF files are accepted.
 */
function UploadCard({ onFileUpload, isAnalyzing, uploadedFile }) {
    const [isDragging, setIsDragging] = useState(false)
    const [error, setError] = useState(null)

    /**
     * Handle drag enter event
     */
    const handleDragEnter = useCallback((e) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(true)
        setError(null)
    }, [])

    /**
     * Handle drag leave event
     */
    const handleDragLeave = useCallback((e) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(false)
    }, [])

    /**
     * Handle drag over event
     */
    const handleDragOver = useCallback((e) => {
        e.preventDefault()
        e.stopPropagation()
    }, [])

    /**
     * Handle file drop
     */
    const handleDrop = useCallback((e) => {
        e.preventDefault()
        e.stopPropagation()
        setIsDragging(false)

        const files = e.dataTransfer.files
        if (files && files.length > 0) {
            const file = files[0]
            validateAndUpload(file)
        }
    }, [])

    /**
     * Handle file input change
     */
    const handleFileInput = (e) => {
        const file = e.target.files?.[0]
        if (file) {
            validateAndUpload(file)
        }
    }

    /**
     * Validate file type and trigger upload
     */
    const validateAndUpload = (file) => {
        setError(null)

        if (file.type !== 'application/pdf') {
            setError('Please upload a PDF file only. Other file types are not supported.')
            return
        }

        if (file.size > 10 * 1024 * 1024) { // 10MB limit
            setError('File size exceeds 10MB limit.')
            return
        }

        onFileUpload(file)
    }

    return (
        <motion.div
            layout
            className="glass"
            style={{
                width: '100%',
                borderRadius: '1.5rem',
                padding: '1.5rem',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)'
            }}
        >
            {/* Dropzone */}
            <motion.div
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                animate={{
                    scale: isDragging ? 1.02 : 1,
                    borderColor: isDragging ? '#0ea5e9' : 'rgba(148, 163, 184, 0.3)'
                }}
                style={{
                    position: 'relative',
                    border: '2px dashed',
                    borderColor: isDragging ? '#0ea5e9' : 'rgba(148, 163, 184, 0.4)',
                    borderRadius: '1rem',
                    padding: '3rem 2rem',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    background: isDragging ? 'rgba(14, 165, 233, 0.05)' : 'transparent',
                    pointerEvents: isAnalyzing ? 'none' : 'auto'
                }}
            >
                <input
                    type="file"
                    accept="application/pdf"
                    onChange={handleFileInput}
                    style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        opacity: 0,
                        cursor: 'pointer'
                    }}
                    disabled={isAnalyzing}
                    aria-label="Upload PDF resume"
                />

                <div style={{ textAlign: 'center' }}>
                    <AnimatePresence mode="wait">
                        {isAnalyzing ? (
                            // Analyzing State
                            <motion.div
                                key="analyzing"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}
                            >
                                {/* Spinning loader */}
                                <div style={{ position: 'relative', width: '4rem', height: '4rem' }}>
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                                        style={{
                                            width: '4rem',
                                            height: '4rem',
                                            border: '4px solid rgba(14, 165, 233, 0.2)',
                                            borderTopColor: '#0ea5e9',
                                            borderRadius: '50%'
                                        }}
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        inset: 0,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <svg style={{ width: '1.5rem', height: '1.5rem', color: '#0ea5e9' }} fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                </div>

                                <div>
                                    <p style={{ fontSize: '1.125rem', fontWeight: 600, color: '#334155' }}>
                                        Analyzing your resume...
                                    </p>
                                    <p style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '0.25rem' }}>
                                        {uploadedFile?.name}
                                    </p>
                                </div>

                                {/* Progress shimmer bar */}
                                <div style={{
                                    maxWidth: '16rem',
                                    width: '100%',
                                    height: '0.5rem',
                                    background: '#e2e8f0',
                                    borderRadius: '9999px',
                                    overflow: 'hidden'
                                }}>
                                    <motion.div
                                        animate={{ x: ['-100%', '100%'] }}
                                        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                                        style={{
                                            height: '100%',
                                            width: '50%',
                                            background: 'linear-gradient(to right, transparent, #0ea5e9, transparent)'
                                        }}
                                    />
                                </div>
                            </motion.div>
                        ) : (
                            // Default Upload State
                            <motion.div
                                key="upload"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}
                            >
                                {/* Upload Icon */}
                                <motion.div
                                    whileHover={{ scale: 1.1, y: -5 }}
                                    className="pulse-glow"
                                    style={{
                                        width: '4rem',
                                        height: '4rem',
                                        borderRadius: '1rem',
                                        background: 'linear-gradient(to bottom right, #ecfeff, #dbeafe)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                                    }}
                                >
                                    <svg
                                        style={{ width: '2rem', height: '2rem', color: '#0ea5e9' }}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                                        />
                                    </svg>
                                </motion.div>

                                {/* Text */}
                                <div>
                                    <p style={{ fontSize: '1.125rem', fontWeight: 600, color: '#334155' }}>
                                        Drag & drop your{' '}
                                        <span style={{ color: '#0ea5e9' }}>resume</span> here,
                                    </p>
                                    <p style={{ color: '#64748b', marginTop: '0.25rem' }}>or</p>
                                </div>

                                {/* Browse Button */}
                                <motion.button
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        padding: '0.625rem 1.5rem',
                                        background: 'linear-gradient(to right, #06b6d4, #2563eb)',
                                        color: 'white',
                                        fontWeight: 600,
                                        borderRadius: '0.75rem',
                                        border: 'none',
                                        cursor: 'pointer',
                                        boxShadow: '0 10px 15px -3px rgba(6, 182, 212, 0.25)'
                                    }}
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <svg style={{ width: '1.25rem', height: '1.25rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    Browse PDF file
                                </motion.button>

                                {/* File requirements */}
                                <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                                    PDF files only. Max size: 5MB
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>

            {/* Error Message */}
            <AnimatePresence>
                {error && (
                    <motion.div
                        initial={{ opacity: 0, y: -10, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: 'auto' }}
                        exit={{ opacity: 0, y: -10, height: 0 }}
                        style={{
                            marginTop: '1rem',
                            padding: '1rem',
                            background: 'rgba(254, 202, 202, 0.5)',
                            border: '1px solid #fecaca',
                            borderRadius: '0.75rem'
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <svg style={{ width: '1.25rem', height: '1.25rem', color: '#ef4444', flexShrink: 0 }} fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            <p style={{ fontSize: '0.875rem', color: '#b91c1c' }}>{error}</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}

export default UploadCard
