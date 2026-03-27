import './App.css';
import Footer from './components/Footer';
// import About from './components/About';
import Navbar from './components/Navbar'; 
import TextForm from './components/TextForm'; 
import React, {useState} from 'react' 
import Alert from './components/Alert';
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route
// } from "react-router-dom";

function App() {
  const [mode , setMode] = useState('light'); 
  const [alert , setAlert] = useState(null);

  const showAlert = (message , type) => {
    setAlert({
      msg : message,
      type : type
    });
    setTimeout(() => {
      setAlert(null);
    }, 1000);
  };

  const toggleMode = () =>{
    if (mode === 'dark') {
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light mode has been enabled" , "success");
    }
    else {
      setMode('dark');
      document.body.style.backgroundColor = '#042743';
      showAlert("Dark mode has been enabled" , "success");
    }
  }

  return (
    <>
    <Footer mode={mode} />
      <Navbar title="Textutils" mode={mode} toggle={toggleMode}/>
      <Alert alert={alert} />
       {<TextForm mode={mode} showAlert={showAlert} heading="Enter the text to analyze" />}
      <div className='container my-3'>
        {/* All Routes must be inside ONE single <Routes> block */}
       
      </div> 
    
    
    </>
  );
}

export default App;