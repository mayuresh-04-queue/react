import React, {useState} from 'react'

// const [text, setText] = useState("Enter text here..."); //this line is used to create a state variable called text and a function
//  called setText to update the value of text.


export default function TextForm(props) {

  const [text, setText] = useState("");

  const loFunction = (e) => {
    setText(text.toLowerCase()); // This will convert the text to lowercase and update the state variable text.
    props.showAlert("Converted to Lowercase", "success");
  }

  const UpFunction = (e) => {
    setText(text.toUpperCase());
    props.showAlert("Converted to Uppercase", "success");
    // This will convert the text to uppercase and update the state variable text.
  }

  const ClearFunction = (e) => {
    setText(""); // This will clear the text and update the state variable text to an empty string.
    props.showAlert("Text cleared", "success");
  }

  //email extraction function
  const emailFunction = (e) => {
    let email = text + "@gmail.com"; // This will extract the email from the text and return it as an array.
    setText(email); // This will update the state variable text with the extracted email.
    props.showAlert("Email extracted", "success");
  }

  const handleOnChange = (event) => {
    setText(event.target.value);
  }

  const copyText = (e) => {
    navigator.clipboard.writeText(text); // navigotor.clipboard.writeText() is a method that writes the specified text to the clipboard. In this case, it will copy the current value of the state variable text to the clipboard.
    props.showAlert("Text Copied", "success");
  }
  // const handleOnChange = (event) => {
  // setText(event.target.value); // This captures the keystrokes in the textarea and
  //  updates the state variable text with the current value of the textarea.
  // example: if we type "Hello" in the textarea, then event.target.value will be "Hello" and setText("Hello")
  //  will update the state variable text to "Hello".

  return (

   <>
   <div className="container" style={{color: props.mode ==='dark'?'white':'#042743'}}>
    <div className="mb-3">
      <h1>Word Counter</h1>
    <h1>{props.heading}</h1>
    <textarea className="form-control" id="myBox" onChange = {handleOnChange} value={text} rows="9" style={{color: props.mode ==='dark'?'white':'#042743' , backgroundColor: props.mode === 'dark' ? 'black' : 'white'}}></textarea>
    <button className="btn btn-primary mx-3" onClick={UpFunction} > Make Upper Case</button>
    <button className="btn btn-primary mx-3" onClick={loFunction}>Make Lower Case</button>
    <button className="btn btn-primary mx-3" onClick={ClearFunction}>Clear Text</button>
    <button className="btn btn-primary mx-3" onClick={emailFunction}>Extract Email</button>
    <button className="btn btn-primary mx-3" onClick={copyText}>Copy Text</button>
  </div>
   </div>

   <div className="container" style={{color: props.mode ==='dark'?'white':'#042743'}}>
    <h1>YOUR TEXT SUMMARY</h1>
    <p>{text.split(" ").length} words and {text.length} characters</p>
    <p> {0.008 * text.split(" ").length} minutes read</p>
   </div>

   <div className="container">
      <p style={{color: props.mode ==='dark'?'white':'#042743' , backgroundColor: props.mode === 'dark' ? 'black' : 'white'}}>preview:</p>
      <p className="form-control" style={{color: props.mode ==='dark'?'white':'#042743' , backgroundColor: props.mode === 'dark' ? 'black' : 'white'}}>
        {text === "" ? "Enter text to preview" : text}
      </p>
    </div>
  </>

    
  )

}


