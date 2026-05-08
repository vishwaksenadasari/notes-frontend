import {useState} from 'react';
import api from '../api/axios';

function Signup({onSwitch}){
    const [name,setName]=useState('');
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [error, setError]=useState('');

    async function handleSignup(){
        if(!name || !email || !password){
            return setError('All fields are required');
        }

        try{
            await api.post('/auth/signup', {name, email, password});
            alert('Account Created! Please Login.')
            onSwitch();
        }catch(err){
            setError(err.response?.data?.error || 'signup failed');
        }
    }
    return (
        <div>
            <h2>Create Account</h2>
            {error && <p style={{color: 'red'}}>{error}</p>}
            <input placeholder='Name' value={name} onChange={e=>setName(e.target.value)} />
            <input placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} />
            <input placeholder='Password' value={password} onChange={e=>setPassword(e.target.value)} />

            <button onClick={handleSignup}>Sign Up</button>
            <p>Already have an account?<span onClick={onSwitch}>Login</span></p>
        </div>
    );
}
export default Signup;