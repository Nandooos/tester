
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import JobPage from './components/JobList'
import JobList from './components/JobList'

function App() {


  return (
    <>
     <div className="job-page">
      <h1>Available Jobs</h1>
    <JobList/>
    </div>

     
    </>
  )
}

export default App
