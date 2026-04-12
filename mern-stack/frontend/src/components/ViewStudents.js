import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ViewStudents() {
    const [students, setStudents] = useState([]);

    // This runs as soon as the component loads
    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = () => {
        axios.get('http://localhost:5000/student/view')
            .then(res => setStudents(res.data))
            .catch(err => console.error("Error fetching students:", err));
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this record?")) {
            axios.delete(`http://localhost:5000/student/delete/${id}`)
                .then(() => {
                    alert("🗑️ Student Deleted");
                    fetchStudents(); // Refresh the list
                })
                .catch(err => console.error("Error deleting student:", err));
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h3>Student Records</h3>
            {students.length === 0 ? (
                <p>No records found. Add a student above!</p>
            ) : (
                <table border="1" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                            <th style={{ padding: '10px' }}>Name</th>
                            <th style={{ padding: '10px' }}>Email</th>
                            <th style={{ padding: '10px' }}>Course</th>
                            <th style={{ padding: '10px' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map(s => (
                            <tr key={s._id}>
                                <td style={{ padding: '10px' }}>{s.name}</td>
                                <td style={{ padding: '10px' }}>{s.email}</td>
                                <td style={{ padding: '10px' }}>{s.course}</td>
                                <td style={{ padding: '10px' }}>
                                    <button 
                                        onClick={() => handleDelete(s._id)}
                                        style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '4px' }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default ViewStudents;