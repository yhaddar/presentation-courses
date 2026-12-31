export const dataAnalysisModules = [
  {
    id: 'intro',
    title: 'Introduction to Data Analysis',
    lessons: [
      {
        id: 'lesson-1',
        title: 'What is Data Analysis?',
        content: (
          <div>
            <h2>Understanding Data Analysis</h2>
            <p>Data analysis is the process of inspecting, cleansing, transforming, and modeling data to discover useful information, draw conclusions, and support decision-making.</p>
            <h3>Key Components</h3>
            <ul>
              <li>Data Collection</li>
              <li>Data Cleaning</li>
              <li>Exploratory Data Analysis</li>
              <li>Statistical Analysis</li>
              <li>Data Visualization</li>
              <li>Predictive Modeling</li>
            </ul>
          </div>
        )
      },
      {
        id: 'lesson-2',
        title: 'The Data Analysis Process',
        content: (
          <div>
            <h2>Data Analysis Workflow</h2>
            <p>A typical data analysis process includes:</p>
            <ol>
              <li>Define Objectives</li>
              <li>Collect Data</li>
              <li>Clean and Prepare Data</li>
              <li>Explore Data</li>
              <li>Analyze Data</n              </li>
              <li>Interpret Results</n              </li>
              <li>Communicate Findings</n              </li>
            </ol>
          </div>
        )
      }
    ]
  },
  {
    id: 'statistics',
    title: 'Statistics Fundamentals',
    lessons: [
      {
        id: 'lesson-1',
        title: 'Descriptive Statistics',
        content: (
          <div>
            <h2>Descriptive Statistics</h2>
            <p>Descriptive statistics summarize and describe the main features of a dataset.</p>
            <h3>Common Measures</h3>
            <ul>
              <li>Measures of Central Tendency: Mean, Median, Mode</li>
              <li>Measures of Dispersion: Range, Variance, Standard Deviation</li>
              <li>Shape of Distribution: Skewness, Kurtosis</li>
            </ul>
          </div>
        )
      },
      {
        id: 'lesson-2',
        title: 'Inferential Statistics',
        content: (
          <div>
            <h2>Inferential Statistics</h2>
            <p>Inferential statistics allow us to make predictions or inferences about a population based on a sample of data.</p>
            <h3>Key Concepts</h3>
            <ul>
              <li>Hypothesis Testing</li>
              <li>Confidence Intervals</li>
              <li>p-values</li>
              <li>Statistical Significance</li>
            </ul>
          </div>
        )
      }
    ]
  }
]