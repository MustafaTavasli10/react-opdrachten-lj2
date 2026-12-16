import { useState } from 'react';
import './App.css'
import CreateMessage from './components/CreateMessage'
import MessageList from './components/MessageList'

function App() {

const [textInput, setTextInput ] = useState('');
const [message, setMessage] = useState([]);

let name = 'Jason'

  return (
    <>
 {message.map((message, index) => (<MessageList key={index} name= {name} message= {message}/>))}
      <CreateMessage textInput={textInput} setTextInput={setTextInput} message={message} setMessage={setMessage}/>
      
    </>
  )
}

export default App
