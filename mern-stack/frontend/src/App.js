import React from 'react';
import AddStudent from './components/AddStudent';
import ViewStudents from './components/ViewStudents';

function App() {
  return (
    <div style={{ 
      fontFamily: 'Arial, sans-serif', 
      maxWidth: '900px', 
      margin: '40px auto', 
      textAlign: 'center',
      backgroundColor: '#f9f9f9',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
    }}>
      <h1 style={{ color: '#333' }}>Student Portfolio Management System</h1>
      <p style={{ color: '#666' }}>MERN Stack CRUD Application</p>
      <hr style={{ margin: '20px 0', border: '0', borderTop: '1px solid #eee' }} />
      
      {/* This renders the form to add students */}
      <AddStudent />
      
      {/* This renders the table to see and delete students */}
      <ViewStudents />
    </div>
  );
}

export default App;