import React, { useState } from 'react';
import axios from 'axios';

function AddStudent() {
    // This 'state' holds the data you type into the form
    const [student, setStudent] = useState({ name: '', email: '', course: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Sending the data to our backend server on Port 5000
        axios.post('http://localhost:5000/student/add', student)
            .then(() => {
                alert('✨ Student Added Successfully!');
                // This clears the form or refreshes the data later
                window.location.reload(); 
            })
            .catch(err => console.error("Error adding student:", err));
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', marginBottom: '20px' }}>
            <h3>Add New Portfolio Entry</h3>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" placeholder="Name" 
                    onChange={e => setStudent({...student, name: e.target.value})} 
                    required style={{ margin: '5px', padding: '8px' }}
                /><br/>
                <input 
                    type="email" placeholder="Email" 
                    onChange={e => setStudent({...student, email: e.target.value})} 
                    required style={{ margin: '5px', padding: '8px' }}
                /><br/>
                <input 
                    type="text" placeholder="Course (e.g. B.Tech CSE)" 
                    onChange={e => setStudent({...student, course: e.target.value})} 
                    required style={{ margin: '5px', padding: '8px' }}
                /><br/>
                <button type="submit" style={{ marginTop: '10px', padding: '10px 20px', cursor: 'pointer' }}>
                    Add Student
                </button>
            </form>
        </div>
    );
}

export default AddStudent;