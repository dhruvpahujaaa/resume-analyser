# ResumeIQ - AI Resume Analyzer

An intelligent resume analysis tool that evaluates your resume and provides actionable insights with a comprehensive score and detailed suggestions for improvement.

## 🎯 Features

- **PDF Resume Upload**: Easily upload your resume in PDF format
- **AI-Powered Analysis**: Advanced keyword detection and formatting analysis
- **Resume Score**: Get a score out of 100 based on industry standards
- **Detailed Suggestions**: Receive personalized recommendations to improve your resume
- **Keyword Detection**: Identify detected skills and keywords in your resume
- **Real-time Analysis**: Get results in just a few seconds
- **Dark Mode Support**: Modern UI with light/dark theme toggle

## 📸 Screenshots

![ResumeIQ Analysis Dashboard](./public/image.png)

*ResumeIQ dashboard showing resume analysis with score, detected keywords, and improvement suggestions*

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/dhruvpahujaaa/resume-analyser.git
cd resume-analyser
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/
│   ├── FilePreview.jsx      # Resume file preview component
│   ├── Footer.jsx           # Footer section
│   ├── Header.jsx           # Header section
│   ├── Navbar.jsx           # Navigation bar
│   ├── ScoreCard.jsx        # Resume score display component
│   ├── SuggestionsList.jsx  # Improvement suggestions component
│   └── UploadCard.jsx       # File upload component
├── App.jsx                  # Main application component
├── main.jsx                 # Application entry point
└── assets/                  # Static assets
```

## 🛠️ Tech Stack

- **Frontend Framework**: React.js
- **Build Tool**: Vite
- **Styling**: CSS3
- **Package Manager**: npm

## 📊 How It Works

1. Upload your PDF resume
2. The analyzer scans your resume for keywords and formatting
3. Generates a score based on keyword relevance and formatting
4. Displays detected keywords and skills
5. Provides actionable suggestions for improvement

## 📈 Scoring Criteria

The resume score is calculated based on:
- Keyword relevance to industry standards
- Proper formatting and structure
- Use of action verbs
- Inclusion of key skills and certifications
- Overall content quality

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created by [Dhruv Pahuja](https://github.com/dhruvpahujaaa)

## 📞 Support

If you have any questions or need assistance, please open an issue on the [GitHub repository](https://github.com/dhruvpahujaaa/resume-analyser).
