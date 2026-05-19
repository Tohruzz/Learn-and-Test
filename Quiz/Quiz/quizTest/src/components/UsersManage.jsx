import Paper from '@mui/material/Paper';
import axios from 'axios';
import React, { useEffect, useState } from 'react';

const UsersManage = () => {
  const [allUsers, setAllUsers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/users/all")
      .then(res => setAllUsers(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '30px', padding: '10px' }}>
      <Paper 
        elevation={20} 
        style={{ 
          padding: '20px', 
          width: '100%', 
          maxWidth: '900px', 
          borderRadius: '15px', 
          backgroundColor: '#b3dae5ff', 
          overflowX: 'auto' 
        }}
      >
        <h3 style={{ textAlign: 'center', color: '#0b657e', marginBottom: '20px' }}>List of Users</h3>
        <table style={{ 
          width: '100%', 
          borderCollapse: 'separate', 
          borderSpacing: '0', 
          borderRadius: '10px', 
          overflow: 'hidden',
          minWidth: '600px' 
        }}>
          <thead>
            <tr style={{ backgroundColor: '#b6e1edff', color: '#020607ff' }}>
              <th style={{ padding: '12px', textAlign: 'center' }}>Username</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Email</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Mobile</th>
              <th style={{ padding: '12px', textAlign: 'center' }}>Password</th>
            </tr>
          </thead>
          <tbody>
            {allUsers.map((user, index) => (
              <tr 
                key={index} 
                style={{ 
                  backgroundColor: '#cee1f1ff' , 
                  transition: '0.3s' 
                }}
                
                
              >
                <td style={{ padding: '12px', textAlign: 'center', wordBreak: 'break-word' }}>{user.fullName}</td>
                <td style={{ padding: '12px', textAlign: 'center', wordBreak: 'break-word' }}>{user.email}</td>
                <td style={{ padding: '12px', textAlign: 'center', wordBreak: 'break-word' }}>{user.mobile}</td>
                <td style={{ padding: '12px', textAlign: 'center', wordBreak: 'break-word' }}>{user.password}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Paper>
    </div>
  );
};

export default UsersManage;
