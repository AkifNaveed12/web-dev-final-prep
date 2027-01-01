import ComponentName from "./ComponentName";
import StudentCard from "./StudentCard";
import Header from "./Header.jsx";
import Home from "./Home.jsx";
import Footer from "./Footer.jsx";
import Card from "./Card.jsx";
import Product from "./Product.jsx";
import CardTest from "./CardTest.jsx";
import Event from "./Event.jsx";
import Students from "./Students.jsx";
import Anchor from "./Anchor.jsx";
import Counter from "./Counter.jsx";
import Visible from "./Visible.jsx";
import Quantity from "./Quantity.jsx";
import BookUpdate from "./BookUpdate.jsx";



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
      <StudentCard name="Ali" cgpa={3.7} />
      <StudentCard name="Sara" cgpa={3.9} />
      <Product name="ball" price={100} inStock={true} test="hello" />
      
      <Home />

      < Card/>
      <CardTest title="Student Profile">
        <div style={{color:"black", backgroundColor: "white", borderRadius:"50px", height: "100px", width: "100px"}}>P</div>
        <p>Akif Naveed</p>
        <button>Edit Profile</button>
      </CardTest>

      <CardTest title="Academic Record">
        <p>CGPA: 3.70</p>
        <p>Semester: 5</p>
      </CardTest>
      <Event/>
      <Students />
      <Anchor />
      <Counter/>
      <Visible/>
      <Quantity/>
      <BookUpdate />
      <Footer />
    </>
  );
}

export default App
