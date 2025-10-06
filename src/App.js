import './App.css';
import Card from 'react-bootstrap/Card';
import Name from './name';
import Description from './description';
import Price from './price';
import Image from './image';
import { Button } from 'react-bootstrap';

function App() {
  const firstName = ""
   const alertMyInput = name => alert(name);
  return (
    <div className="App" style={{backgroundSize: 'cover',backgroundRepeat: 'no-repeat',backgroundPosition: 'center',width: '100%',padding: '20px',minHeight: '100vh', }}>
      <Card style={{ width: '18rem', backgroundColor: 'white'}}>
      <Image/>
      <Card.Body>
        
        <Card.Title><Name/></Card.Title>
        <Card.Text>
          <Price/>
          <Description/>
        </Card.Text>
        <Button variant="primary">Buy Now</Button>
      </Card.Body>
    </Card>
    <div style={{marginTop: '20px', color: 'white'}}>Hello {firstName ? firstName : "there"}</div>
    {firstName && (<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIEjNxafvUdCjIWnT44mpS5WlRBoNrGdTrQgs-xWa229Hddi3hjF5AFX2752f1vLHTeVQ&usqp=CAU" alt="" 
    style={{borderRadius: '50%', width: '90px', height: '90px'}}/>)}
    </div>
  );
}

export default App;
