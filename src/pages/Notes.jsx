import {useState,useEffect} from 'react';
import api from '../api/axios';

function Notes({onLogout}){
    const [notes,setNotes]=useState([]);
    const [title,setTitle]=useState('');
    const [body,setBody]=useState('');
    const [error,setError]=useState('');

    async function fetchNotes(){
        try{
            const {data}=await api.get('/notes');
            setNotes(data);
        }catch(err){
            setError('Failed to Login');
        }
    }

    useEffect(()=>{
        fetchNotes();
    },[]);

    async function createNote(){
        if(!title || !body) return setError('Fill in both fields');
        try{
            const {data}=await api.post('/notes',{title,body});
            setNotes([...notes,data]);
            setTitle('');
            setBody('');
            setError('');
        }catch(err){
            setError(err.response?.data?.error || 'Failed to create note');
        }
    }
    async function deleteNote(id){
        try{
            await api.delete(`/notes/${id}`);
            setNotes(notes.filter(note=>note.id!==id));
        }catch(err){
            console.error(err);
            setError('Failed to delete note');
        }
    }
    function handleLogout(){
        localStorage.removeItem('token');
        onLogout();
    }
    return (
        <div>
            <div>
                <h1>My notes</h1>
                <button onClick={handleLogout}>Logout</button>
            </div>
            
            {error && <p style={{color: 'red'}}>{error}</p>}
            
            <input placeholder='title' value={title} onChange={e=>setTitle(e.target.value)} />
            <input placeholder='body' value={body} onChange={e=>setBody(e.target.value)} />
            <button onClick={createNote}>Add Notes</button>

            {notes.map(note => (
                <div key={note.id}>
                    <h3>{note.title}</h3>
                    <p>{note.body}</p>
                    <button onClick={()=>deleteNote(note.id)}>Delete</button>    
                </div>
            ))}
        </div>
    );
}

export default Notes;