import React, { useState } from 'react'

export default function TextForm(props) {

  const handleUpClick = () => {
    // console.log("uppercase was clicked");
    let newText = text.toUpperCase();
    setText(newText)
    props.showAlert("converted to uppercase", "success");
  }

  const handleLoClick = () => {
    // console.log("uppercase was clicked");
    let newText = text.toLowerCase();
    setText(newText)
    props.showAlert("converted to lowercase", "success");
  }

  const handleClearClick = () => {
    // console.log("uppercase was clicked");
    let newText = ' ';
    setText(newText)
  }

  const handleOnChange = (event) => {
    // console.log("onchange");
    setText(event.target.value);
  }

  const [text, setText] = useState('enter text here');
  // setText("new text"); // correct way to change the text

  return (
    <>
      <div
        className="container"
        style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}
      >
        <h1>{props.heading}</h1>

        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnChange}
            style={{
              backgroundColor: props.mode === 'dark' ? 'grey' : 'white',
              color: props.mode === 'dark' ? 'white' : '#042743'
            }}
            id="myBox"
            rows="8"
          ></textarea>
        </div>

        <button className="btn btn-primary mx-2" onClick={handleUpClick}>
          convert to upper case
        </button>

        <button className="btn btn-primary mx-2" onClick={handleLoClick}>
          convert to lower case
        </button>

        <button className="btn btn-primary mx-2" onClick={handleClearClick}>
          clear
        </button>
      </div>

      <div
        className="container my-2"
        style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}
      >
        <h1>your text summary</h1>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").length} minutes to read</p>

        <h2>preveiw</h2>
        <p>
          {text.length > 0
            ? text
            : "enter something in the text box above to preview it here"}
        </p>
      </div>
    </>
  )
}
