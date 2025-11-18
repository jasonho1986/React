function Personalinfo() {
  const name = "Jason Ho"
  const isParagraph = true
  const programLang = ['Meow' , 'React', 'Python']
  const hobbies = ['Swimming', 'Hiking', 'Masterdebating']

  return (
    // The outermost element must be a single root (here, a div)
    <div>
      <header>
        {/* 1. Embedding JavaScript expressions */}
        <h1>Hello, {name}!</h1>
      </header>

      {/* 2. Conditional rendering */}
    <p>{isParagraph ? "My favorite Programming Language is" : "He doesn't like Programming!"}</p>
      <div className="programLang-container">
        <h3>Favorite Programming Language:</h3>
        {/* 4. Rendering lists */}
        <ul>
          {programLang.map((programLang, index) => (
            <li key={index}>{programLang}</li>
          ))}
        </ul>
      </div>

      <p>{isParagraph ? "And this are my hobbies" : "I dont like sports"}</p>
    
    

      {/* 3. Using className instead of class */}
      <div className="hobbies-container">
        <h3>Hobbies:</h3>
        {/* 4. Rendering lists */}
        <ul>
          {hobbies.map((hobbies, index) => (
            <li key={index}>{hobbies}</li>
          ))}
        </ul>
        <p>Current time: {new Date().toLocaleTimeString()}</p>
      </div>

      {/* 5. Self-closing tags */}
      {/* 🚨 NOTE: The absolute path for the image will only work locally. 
         For web development, you should use a relative path or an imported asset. */}
      <img src="/1.jpg" alt="Image fom local Project directory" />
      <br />
      <hr />
    </div> // The single closing tag for the root div
  )
}

// FIX: Correctly export the function (the variable Personalinfo)
export default Personalinfo;