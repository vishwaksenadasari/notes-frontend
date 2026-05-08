import {useState} from 'react';
import api from '../api/axios'

function Login({onLogin, onSwitch}){
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [error,setError]=useState('');
    async function handleLogin(){
        if(!email || !password){
            return setError('email and password are required');
        }
        try{
            const {data} = await api.post('/auth/login',{email,password});
            localStorage.setItem('token',data.token);
            onLogin();
        }
        catch(err){
            setError(err.response?.data?.error || 'Login failed');
        }
    }
    return (
        <div>
            <h2>Login</h2>
            {error  && <p style={{color: 'red'}}>{error}</p> }
            <input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)} />
            <input placeholder='password' value={password} onChange={e=>setPassword(e.target.value)} />
            <button onClick={handleLogin}>Login</button>
            <p>No account? <span onClick={onSwitch}>Sign Up</span></p>
        </div>
    );
}

export default Login;