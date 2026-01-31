import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Header from './components/Header'
import UploadCard from './components/UploadCard'
import FilePreview from './components/FilePreview'
import ScoreCard from './components/ScoreCard'
import SuggestionsList from './components/SuggestionsList'
import Footer from './components/Footer'
import './App.css'

/**
 * ResumeIQ - AI Resume Analyzer
 * 
 * A frontend-only demo application that simulates resume analysis.
 * No actual parsing happens - all data is mocked for demonstration purposes.
 */
function App() {
  // Dark mode state - initialized from system preference
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    return false
  })

  // File upload state
  const [uploadedFile, setUploadedFile] = useState(null)

  // Analysis state machine: 'idle' | 'analyzing' | 'complete'
  const [analysisState, setAnalysisState] = useState('idle')

  // Mocked analysis results
  const [analysisResults, setAnalysisResults] = useState(null)

  // Apply dark mode class to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = (e) => setDarkMode(e.matches)
    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  /**
   * Handle file upload
   * Validates file type and triggers mock analysis
   */
  const handleFileUpload = (file) => {
    if (!file) return

    // Validate PDF file type
    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file only.')
      return
    }

    setUploadedFile(file)
    setAnalysisState('analyzing')

    // Simulate analysis delay (1.5 - 3 seconds)
    const analysisTime = Math.random() * 1500 + 1500

    setTimeout(() => {
      // Generate mocked analysis results
      const mockResults = generateMockAnalysis()
      setAnalysisResults(mockResults)
      setAnalysisState('complete')
    }, analysisTime)
  }

  /**
   * Generate mock analysis data
   * Returns a random score and relevant suggestions
   */
  const generateMockAnalysis = () => {
    // Random score between 55 and 95
    const score = Math.floor(Math.random() * 40) + 55

    // Mock extracted keywords
    const allKeywords = [
      'JavaScript', 'React', 'TypeScript', 'Node.js', 'Python',
      'Leadership', 'Communication', 'Problem-solving', 'Teamwork',
      'Project Management', 'Agile', 'Git', 'AWS', 'Docker'
    ]

    // Randomly select 4-7 keywords
    const numKeywords = Math.floor(Math.random() * 4) + 4
    const shuffled = allKeywords.sort(() => 0.5 - Math.random())
    const extractedKeywords = shuffled.slice(0, numKeywords)

    // Suggestions based on score ranges
    const allSuggestions = [
      {
        id: 1,
        text: 'Add more action verbs to describe your achievements',
        icon: 'pencil'
      },
      {
        id: 2,
        text: 'Include relevant keywords matching the job description',
        icon: 'key'
      },
      {
        id: 3,
        text: 'Quantify results to emphasize your impact',
        icon: 'chart'
      },
      {
        id: 4,
        text: 'Consider adding a professional summary section',
        icon: 'user'
      },
      {
        id: 5,
        text: 'Include links to your portfolio or GitHub profile',
        icon: 'link'
      },
      {
        id: 6,
        text: 'Ensure consistent formatting throughout the document',
        icon: 'format'
      },
      {
        id: 7,
        text: 'Highlight relevant certifications or training',
        icon: 'badge'
      }
    ]

    // Select 3-5 suggestions based on score
    const numSuggestions = score > 80 ? 3 : score > 65 ? 4 : 5
    const suggestions = allSuggestions.slice(0, numSuggestions)

    // Determine rating text based on score
    let ratingText = 'Good Job!'
    if (score >= 90) ratingText = 'Excellent!'
    else if (score >= 80) ratingText = 'Great Work!'
    else if (score >= 70) ratingText = 'Good Job!'
    else if (score >= 60) ratingText = 'Nice Start!'
    else ratingText = 'Keep Improving!'

    return {
      score,
      keywords: extractedKeywords,
      suggestions,
      ratingText
    }
  }

  /**
   * Reset the analyzer to upload a new file
   */
  const handleReset = () => {
    setUploadedFile(null)
    setAnalysisState('idle')
    setAnalysisResults(null)
  }

  return (
    <div
      className={`animated-gradient ${darkMode ? 'dark' : ''}`}
      style={{
        minHeight: '100vh',
        width: '100%',
        transition: 'background-color 0.3s ease, color 0.3s ease'
      }}
    >
      {/* Fixed Navbar */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Overlay gradient */}
      <div
        style={{
          minHeight: '100vh',
          width: '100%',
          background: darkMode
            ? 'linear-gradient(to bottom right, rgba(15, 23, 42, 0.5), rgba(30, 27, 75, 0.5))'
            : 'linear-gradient(to bottom right, rgba(236, 254, 255, 0.5), rgba(250, 245, 255, 0.5))',
          position: 'relative'
        }}
      >
        {/* Decorative background elements */}
        <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          <div
            className="floating"
            style={{
              position: 'absolute',
              top: '8rem',
              right: '10%',
              width: '20rem',
              height: '20rem',
              background: 'linear-gradient(to bottom right, rgba(34, 211, 238, 0.15), rgba(59, 130, 246, 0.15))',
              borderRadius: '50%',
              filter: 'blur(60px)'
            }}
          />
          <div
            className="floating"
            style={{
              position: 'absolute',
              bottom: '10rem',
              left: '5%',
              width: '24rem',
              height: '24rem',
              background: 'linear-gradient(to bottom right, rgba(192, 132, 252, 0.15), rgba(236, 72, 153, 0.15))',
              borderRadius: '50%',
              filter: 'blur(60px)',
              animationDelay: '-3s'
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '500px',
              height: '500px',
              background: 'linear-gradient(to bottom right, rgba(56, 189, 248, 0.08), rgba(167, 139, 250, 0.08))',
              borderRadius: '50%',
              filter: 'blur(80px)'
            }}
          />
        </div>

        {/* Main content container - CENTERED with top padding for navbar */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            maxWidth: '56rem',
            marginLeft: 'auto',
            marginRight: 'auto',
            paddingLeft: '1.5rem',
            paddingRight: '1.5rem',
            paddingTop: '6rem', // Space for fixed navbar
            paddingBottom: '2rem'
          }}
        >
          {/* Header with title */}
          <Header darkMode={darkMode} />

          {/* Main content area */}
          <main style={{ marginTop: '2.5rem' }}>
            <AnimatePresence mode="wait">
              {/* Upload Card - shown when no file is uploaded or analyzing */}
              {(analysisState === 'idle' || analysisState === 'analyzing') && (
                <motion.div
                  key="upload"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  style={{ width: '100%' }}
                >
                  <UploadCard
                    onFileUpload={handleFileUpload}
                    isAnalyzing={analysisState === 'analyzing'}
                    uploadedFile={uploadedFile}
                  />
                </motion.div>
              )}

              {/* Results Section - shown when analysis is complete */}
              {analysisState === 'complete' && analysisResults && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  style={{
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.5rem'
                  }}
                >
                  {/* File Preview with Score */}
                  <FilePreview
                    fileName={uploadedFile?.name}
                    score={analysisResults.score}
                    darkMode={darkMode}
                  />

                  {/* Score Card with animated progress bar */}
                  <ScoreCard
                    score={analysisResults.score}
                    keywords={analysisResults.keywords}
                    ratingText={analysisResults.ratingText}
                    darkMode={darkMode}
                  />

                  {/* Improvement Suggestions */}
                  <SuggestionsList
                    suggestions={analysisResults.suggestions}
                    ratingText={analysisResults.ratingText}
                    darkMode={darkMode}
                  />

                  {/* Upload Another Button */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      paddingTop: '1rem'
                    }}
                  >
                    <button
                      onClick={handleReset}
                      style={{
                        padding: '0.875rem 2rem',
                        background: 'linear-gradient(to right, #06b6d4, #2563eb)',
                        color: 'white',
                        fontWeight: 600,
                        borderRadius: '0.75rem',
                        border: 'none',
                        cursor: 'pointer',
                        boxShadow: '0 10px 15px -3px rgba(6, 182, 212, 0.25)',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'scale(1.02)'
                        e.target.style.boxShadow = '0 10px 20px -3px rgba(6, 182, 212, 0.4)'
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'scale(1)'
                        e.target.style.boxShadow = '0 10px 15px -3px rgba(6, 182, 212, 0.25)'
                      }}
                    >
                      Upload Another Resume
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          {/* Footer with disclaimer */}
          <Footer darkMode={darkMode} />
        </div>
      </div>
    </div>
  )
}

export default App
