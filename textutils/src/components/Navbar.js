import PropTypes from 'prop-types' //this line tells that we are using prop-types library to check the type of props that we are passing to the Navbar component.
//  this is a good practice to check the type of props that we are passing to the component because it helps us to avoid errors and bugs in our code.
import { a } from 'react-router-dom';
import About from './About'; // Correct: Looking in the same folder where Navbar.js is
export default function Navbar(props) { //(props) is used to pass data from one component to another component.
//  It is a way to communicate between components in React. 
// Props are read-only, which means that they cannot be modified by the component that receives them. 
// They are passed down from the parent component to the child component as an object. 
// In this case, we are passing the title and home props from the App component to the Navbar component.
//if we have to change props then we have to change it in the App component and not in the Navbar component becasue app.js is the parent component and Navbar.js is the child component.
  
const changeText = () => {
  return props.mode === 'light' ? "Enable Dark Mode" : "Enabled Dark Mode ";
}
 

  return (
    <div>

     <nav className={`navbar navbar-expand-lg navbar-${props.mode}`} 
    style={{ 
        backgroundColor: props.mode === 'dark' ? 'black' : '#f8f9fa',
         //color: props.mode === 'dark' ? 'white' : 'black'
  }}>


  <div className="container-fluid">
    <a href = "#" className="navbar-brand" >{props.title}</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="/navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>

    
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        
        <li className="nav-item">
          <a href = "#" className="nav-a active" aria-current="page" style={{color: props.mode ==='dark'?'white':'black' , backgroundColor: props.mode === 'dark' ? 'black' : 'white'}}>Home</a>  
        </li>

       
      
       
        
      </ul>
        <div className={`form-check form-switch text-${props.mode === 'light' ? 'dark' : 'light'}` }>
      <input className="form-check-input  " onClick = {props.toggle} type="checkbox" id="flexSwitchCheckDefault" />
    <label  className="form-check-label " htmlFor="flexSwitchCheckDefault" style={{color: props.mode ==='dark'?'white':'black' , backgroundColor: props.mode === 'dark' ? 'black' : 'white'}}> {changeText()}</label>
        </div>
       


    </div>
  </div>
</nav>
    </div>
  )
  
}



Navbar.propTypes = {
    title: PropTypes.string.isRequired,
    home: PropTypes.string.isRequired
}

