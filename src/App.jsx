import "./App.css";
import { useRef } from "react";

//el hook useref permite crear una referencia a un elemento del dom como un input o un boton y a traves de esta referencia podemos manipular directamente a este elemento.

const App = () => {
  const emailRef = useRef();
  const passwordRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    // const emailId = emailRef.current.id;
    // emailRef.current.style.color = "yellow";
    const email = emailRef.current.value;
    const password = passwordRef.current.value;
    console.log(`the data sent was: ${email}, ${password}`);
  };
  console.log("re-rendered");

  return (
    <div>
      <h1>my form</h1>
      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor="first">email is: </label>
          <input
            type="email"
            ref={emailRef}
            name="email"
            id="first"
            placeholder="example: user@gmail.com"
          />
        </p>
        <p>
          <label htmlFor="second">password is: </label>
          <input
            type="password"
            ref={passwordRef}
            name="password"
            id="second"
            placeholder="please enter a password"
          />
        </p>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default App;
