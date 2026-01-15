//eventss
f/*unction LightSwitch() {

  const [isToggle,setToggle] = useState(false)
  const [brightness,setBrightness] = useState(50)

  function toggle (){
    setToggle(!isToggle)
  }

  function input (event){
    
      setBrightness(event.target.value)
    }

  
  return (
    <div>
      <h1>Light Control 💡</h1>
      <h2>Status: {isToggle ? "ON":"OFF"}</h2>
      <h3>Brightness: {brightness}% </h3>
      <button
      onClick={toggle}
      >Toggle</button>
      <p>Set Brightness</p>

      <input 
      type="number"
      min="1"
      max='100'
      value={brightness}
      onChange={input}
      placeholder="0%"
      
      ></input>
   
     
    </div>
  );
}




function Testing({isLogged}){
  return  isLogged?"Good Morning": "Please Log in"
}
function Show_Notification({notif,user}){
  return (
    <div>
        <h1>
          Messages
        </h1>
        {notif && user &&<p>You have new Messages</p>}

    </div>
  )
}

function Datadisplay({loading,data}){
  return (
    <div>
      {!loading && data  ? <p>Hello {data}</p> : <p>Still loading</p> }
    </div>
  )
}


function AdminControl({userRole}){
  userRole = userRole.toUpperCase();
  let data = ''
  if(userRole === 'ADMIN'){
    data  = <div>
      <p>Welcome Admin</p>
      <button>Remove User</button>
      <button>Configure Setting</button>

    </div>
 
   
       
  }else{
    data = <div>
      <p>Welcome Home User</p>
      <button>Open Setting</button>
    </div>
  }

  return data

  

}

function Authorized (){
const [open, setOpen] = useState(false);


  return(
    <div className="Container">
        <h1>Task Flow</h1>
        <h2>
          <Testing isLogged={true}/> 
        </h2>
        <h3>
          <Show_Notification notif={true}  user={true}/>  
        </h3>

        <button onClick={()=> setOpen(!open)} >
            Secret Button
        </button>
            {open && <p>This is the secret messages</p>}
            <h4>
                <Datadisplay loading={false} data="MARK JUSTINE TIBOR" />
            </h4>

            <h5>
              <AdminControl userRole="Admin" />
            </h5>
      
    </div>

    ////lesson 6

    import React, { useState } from 'react';
    
    function Dashboard ({userEmail}){
      
      return(
        <div>
          <p>Email: {userEmail}</p>
        </div>
    
      )
     
    
    }
    
    
     function Form ({isLoggedIn,email,setEmail,password,setPassword}){
      if(!isLoggedIn){
        return (
        <div>
          <h1>Login Form</h1>
          <p>Email</p>
          <input id='id' type="email" placeholder='enter email'
          value={email} 
          onChange={(e)=> setEmail(e.target.value)}
          ></input>
          <p>Password</p>
          <input type="password"
          placeholder='Enter Password'
          value={password}
          onChange={(e)=> setPassword(e.target.value)}
          ></input>
        </div>
      )
    
      }
     
    }
    
    function LoginSystem() {
      const [isLoggedIn, setIsLoggedIn] = useState(false);
      const [email, setEmail] = useState('');
      const [password, setPassword] = useState('');
    
     
    
      const handleLogin = () => {
        setIsLoggedIn(true)
    
      };
      
      const handleLogout = () => {
        setEmail("");
        setPassword("");
        setIsLoggedIn(false)
      };
      
    
      return (
        <div>
          <h1>🔐 Login System</h1>
          {isLoggedIn ? <h2>Welcome  Back User</h2> : <h2>Please  Login</h2>}
          {isLoggedIn? 
            <button onClick={handleLogout}>Logout</button>
            :
            <button onClick={handleLogin}>Login</button>     
        }
        {!isLoggedIn && <Form isLoggedIn={isLoggedIn} email={email} setEmail={setEmail} password={password} setPassword={setPassword}/>}
        {isLoggedIn&& <Dashboard userEmail={email} />}
    
    
    
        </div>
      );
    }
    
    function App() {
      return (
        <div>
          <LoginSystem />
        </div>
      );
    }
    
    export default App;

  )*/