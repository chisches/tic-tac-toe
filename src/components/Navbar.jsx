import { Link } from 'react-router-dom';

export default function Navbar( { user }) {
      return (
        <nav style={{display: 'flex', flexDirection: 'row', padding: '10px', marginBottom: '20px' }}>
          {user && (
            <div style={{ marginLeft: 'auto',justifyContent: 'center', alignItems: 'center', display: 'flex' }}>
                <img src={user.picture} alt="Profile" style={{ width: '30px', height: '30px', borderRadius: '50%', marginRight: '10px' }} />
                <span>{user.name}</span>
                <span style={{ marginLeft: '10px', cursor: 'pointer', color: 'red' }} onClick={() => {
                  document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
                  window.location.reload();
                }}>Logout</span>
            </div>
          )}
         
        </nav>
      );
}