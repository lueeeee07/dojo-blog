import './App.css';
import { useState } from 'react';

const Home =() =>{
  const[blogs, setBlogs] = useState([
    {title: "My new website", likes: 30, id: 1},
    {title: "Welcome party for new boss", likes: 50, id: 2},
    {title: "Web dev top tips", likes: 20, id: 3}
  ]);
  return(
    <div className="home">
      <h2>HOME</h2>
    </div>
  );}
function App() {
    const title = "Welcome to the new blog";
    const likes = 50;
    const link = "http://www.google.com";
   const[Age, setAge] = useState(25)
    const [name, setName] = useState( "mario")
    const handleClick = () => {
      setName("luigi")
      setAge(30)
  }
  return (
    <div className="App"> 
      <div className="content">
        <h1>{title}</h1>
        <p>liked {likes} times</p>
        < a href={link}>bees</a>
        <p>{name}</p>
        <p>Age is {Age}</p>
        <button onClick={handleClick}>Click me</button>
      </div>
    </div>
  );
}

export default App;
