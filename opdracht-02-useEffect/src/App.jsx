import './App.css'
import Clock from './components/Clock.jsx';
import DayQuote from './components/DayQuote.jsx';
import PageTimer from './components/PageTimer.jsx';
import WelcomeMessage from './components/WelcomeMessage.jsx';

function App() {

  return (
    <>
      <h1>Opdracht 2 - UseEffect</h1>
      <Clock/>
      <PageTimer/>
      <WelcomeMessage/>
      <DayQuote/>
    </>
  );
}

export default App;
