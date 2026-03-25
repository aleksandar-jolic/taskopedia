 
import { createRoot } from 'react-dom/client'
import './style.css'
import logo from './images/react.png';

const root = createRoot(document.getElementById('root'));

// const pageStyle = {textAlign:'center', padding:'10px'};

function HomePage() {
  return (
    <div>
      <Header />
      <p className='customHeading'> React RULLESS</p>
      <h3 style={{color:"blue"}}>Topics to learn in React course</h3>
      <ul>
        <li>JSX</li>
        <li>Components</li>
        <li>Props</li>
        <li>State</li>
        <li>Lifecycle Methods</li>
      </ul>

      <h3 style={{color:"blue"}}>Why React?</h3>
      
      <ol>
        <li>Component-Based Architecture</li>
        <li>Virtual DOM for Performance</li>
        <li>Rich Ecosystem and Community Support</li>
        <li>Reusable Components</li>
        <li>Strong Backing by Facebook</li>
      </ol>

      <Footer />
    </div>
  );
}

function Header() {
  return (
    <div className="p-3">
      <img src={logo} width="100" />
      <span className="text-success">Welcome to React</span>
    </div>
  );
}

function Footer(){
  return <p style={{textAlign:"center"}}>&copy; 2023 Taskopedia. All rights reserved.</p>
}

root.render(<HomePage />);

