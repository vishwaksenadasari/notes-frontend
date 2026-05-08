import {useState} from 'react';
import Login from './pages/Login';
import Signup from './pages/signup';
import Notes from './pages/notes';

function App(){
  const [isLoggedIn, setLoggedIn]=useState(!!localStorage.getItem('token'));
  const [showSignup, setShowSignup]=useState(false);

  if(isLoggedIn){
    return <Notes onLogout={()=>setLoggedIn(false)} />;
  }
  if(showSignup){
    return <Signup onSwitch={()=>setShowSignup(false)} />;
  }
  return (
    <Login
      onLogin={()=>setLoggedIn(true)}
      onSwitch={()=>setShowSignup(true)}
      />
  );
}

export default App;