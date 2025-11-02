import React from "react";
import UserList from "./components/UserList";

export default function App() {
  return (
    <div className="app-wrap">
      <header style={{textAlign:"center", marginBottom:24}}>
        <h1 style={{color:"#ad1457", margin:0}}>User Directory</h1>
        <p style={{color:"#6b7280", marginTop:6}}>Fetches users from a public API with loading spinner</p>
      </header>

      <UserList />

      <footer style={{textAlign:"center", marginTop:28, color:"#6b7280"}}>
        Built with React • JSONPlaceholder API
      </footer>
    </div>
  );
}
