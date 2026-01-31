import { motion } from 'framer-motion'

/**
 * Footer Component
 * 
 * Displays the attribution and tech stack.
 */
function Footer({ darkMode }) {
    return (
        <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            style={{
                marginTop: '4rem',
                paddingBottom: '2rem',
                textAlign: 'center'
            }}
        >
            {/* Divider */}
            <div style={{
                margin: '1.5rem auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem'
            }}>
                <div style={{
                    height: '1px',
                    width: '4rem',
                    background: darkMode
                        ? 'linear-gradient(to right, transparent, #475569)'
                        : 'linear-gradient(to right, transparent, #e2e8f0)'
                }} />
                <span style={{ color: darkMode ? '#64748b' : '#cbd5e1', fontSize: '0.875rem' }}>✦</span>
                <div style={{
                    height: '1px',
                    width: '4rem',
                    background: darkMode
                        ? 'linear-gradient(to left, transparent, #475569)'
                        : 'linear-gradient(to left, transparent, #e2e8f0)'
                }} />
            </div>

            {/* Tech Stack */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                flexWrap: 'wrap'
            }}>
                <span style={{ fontSize: '0.75rem', color: darkMode ? '#64748b' : '#94a3b8' }}>Built with</span>

                {/* React */}
                <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.375rem',
                    padding: '0.25rem 0.625rem',
                    borderRadius: '0.5rem',
                    background: darkMode ? '#1e293b' : '#f1f5f9',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    color: darkMode ? '#cbd5e1' : '#475569'
                }}>
                    <svg style={{ width: '0.875rem', height: '0.875rem', color: '#06b6d4' }} viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 10.11c1.03 0 1.87.84 1.87 1.89 0 1-.84 1.85-1.87 1.85S10.13 13 10.13 12c0-1.05.84-1.89 1.87-1.89M7.37 20c.63.38 2.01-.2 3.6-1.7-.52-.59-1.03-1.23-1.51-1.9a22.7 22.7 0 01-2.4-.36c-.51 2.14-.32 3.61.31 3.96m.71-5.74l-.29-.51c-.11.29-.22.58-.29.86.27.06.57.11.88.16l-.3-.51m6.54-.76l.81-1.5-.81-1.5c-.3-.53-.62-1-.91-1.47C13.17 9 12.6 9 12 9c-.6 0-1.17 0-1.71.03-.29.47-.61.94-.91 1.47L8.57 12l.81 1.5c.3.53.62 1 .91 1.47.54.03 1.11.03 1.71.03.6 0 1.17 0 1.71-.03.29-.47.61-.94.91-1.47M12 6.78c-.19.22-.39.45-.59.72h1.18c-.2-.27-.4-.5-.59-.72m0 10.44c.19-.22.39-.45.59-.72h-1.18c.2.27.4.5.59.72M16.62 4c-.62-.38-2 .2-3.59 1.7.52.59 1.03 1.23 1.51 1.9.82.08 1.63.2 2.4.36.51-2.14.32-3.61-.32-3.96m-.7 5.74l.29.51c.11-.29.22-.58.29-.86-.27-.06-.57-.11-.88-.16l.3.51m1.45-7.05c1.47.84 1.63 3.05 1.01 5.63 2.54.75 4.37 1.99 4.37 3.68 0 1.69-1.83 2.93-4.37 3.68.62 2.58.46 4.79-1.01 5.63-1.46.84-3.45-.12-5.37-1.95-1.92 1.83-3.91 2.79-5.38 1.95-1.46-.84-1.62-3.05-1-5.63-2.54-.75-4.37-1.99-4.37-3.68 0-1.69 1.83-2.93 4.37-3.68-.62-2.58-.46-4.79 1-5.63 1.47-.84 3.46.12 5.38 1.95 1.92-1.83 3.91-2.79 5.37-1.95M17.08 12c.34.75.64 1.5.89 2.26 2.1-.63 3.28-1.53 3.28-2.26 0-.73-1.18-1.63-3.28-2.26-.25.76-.55 1.51-.89 2.26M6.92 12c-.34-.75-.64-1.5-.89-2.26-2.1.63-3.28 1.53-3.28 2.26 0 .73 1.18 1.63 3.28 2.26.25-.76.55-1.51.89-2.26m9 2.26l-.3.51c.31-.05.61-.1.88-.16-.07-.28-.18-.57-.29-.86l-.29.51m-2.89 4.04c1.59 1.5 2.97 2.08 3.59 1.7.64-.35.83-1.82.32-3.96-.77.16-1.58.28-2.4.36-.48.67-.99 1.31-1.51 1.9M8.08 9.74l.3-.51c-.31.05-.61.1-.88.16.07.28.18.57.29.86l.29-.51m2.89-4.04C9.38 4.2 8 3.62 7.37 4c-.63.35-.82 1.82-.31 3.96a22.7 22.7 0 012.4-.36c.48-.67.99-1.31 1.51-1.9z" />
                    </svg>
                    React
                </span>

                {/* Tailwind */}
                <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.375rem',
                    padding: '0.25rem 0.625rem',
                    borderRadius: '0.5rem',
                    background: darkMode ? '#1e293b' : '#f1f5f9',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    color: darkMode ? '#cbd5e1' : '#475569'
                }}>
                    <svg style={{ width: '0.875rem', height: '0.875rem', color: '#22d3ee' }} viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
                    </svg>
                    Tailwind
                </span>

                {/* Framer Motion */}
                <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.375rem',
                    padding: '0.25rem 0.625rem',
                    borderRadius: '0.5rem',
                    background: darkMode ? '#1e293b' : '#f1f5f9',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    color: darkMode ? '#cbd5e1' : '#475569'
                }}>
                    <svg style={{ width: '0.875rem', height: '0.875rem', color: '#a855f7' }} viewBox="0 0 24 24" fill="currentColor">
                        <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM4 16h8v8z" />
                    </svg>
                    Framer Motion
                </span>
            </div>

            {/* Copyright */}
            <p style={{ marginTop: '1.5rem', fontSize: '0.75rem', color: darkMode ? '#64748b' : '#94a3b8' }}>
                © 2024 ResumeIQ · AI Resume Analyzer
            </p>
        </motion.footer>
    )
}

export default Footer
