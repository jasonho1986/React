

function JSXExamples() {
  const name = "Jason Ho"
  const isLearning = false
  const skills = ['JavaScript', 'React', 'CSS']

  return (
    // The outermost element must be a single root (here, a div)
    <div>
      <header>
        {/* 1. Embedding JavaScript expressions */}
        <h1>Hello, {name}!</h1>
      </header>

      {/* 2. Conditional rendering */}
      <p>{isLearning ? "Currently learning React" : "React expert"}</p>

      {/* 3. Using className instead of class */}
      <div className="skill-container">
        <h3>Skills:</h3>
        {/* 4. Rendering lists */}
        <ul>
          {skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </div>

      {/* 5. Self-closing tags */}
      <img src="/vite.svg" alt="Vite logo" />
      <br />
      <hr />
    </div> // The single closing tag for the root div
  )
}

export default JSXExamples
