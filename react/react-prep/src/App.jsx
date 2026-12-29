import ComponentName from "./ComponentName";
import StudentCard from "./StudentCard";
import Header from "./Header.jsx";
import Home from "./Home.jsx";
import Footer from "./Footer.jsx";
import Card from "./Card.jsx";
function App() {
  const isLoggedIn = false;
  const name = "akif";
  const regNo = "FA24-BSE-129";
  const semester = 5;
  const cgpa = 3.70;

  return (
    <>
    
       <Header />

      <div> 
      {isLoggedIn 
      ? <h1> Dashboard</h1> 
      : <h1>Please Login</h1> 
      } 
      </div>
      <h1 style={{color: "pink", backgroundColor: "black"}}>My details</h1>
      <h1>My name is: {name}</h1>
      <h2>My reg no is {regNo}</h2>
      <h3>my sem is {semester}</h3>
      <h1>my cgpa is {cgpa}</h1>
      <h1>{cgpa + 0.1}</h1>
      <ComponentName />
      <StudentCard />
      
      <Home />

      < Card/>
      <Footer />
    </>
  );
}

export default App
