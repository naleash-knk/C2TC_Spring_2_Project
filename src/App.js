import React, { useEffect, useState } from "react";
import Topbar from "./components/Topbar";
import Sidebar from "./components/Sidebar";
import DashboardCards from "./components/DashboardCards";
import ShopOwnerForm from "./components/ShopOwnerForm";
import ShopOwnerList from "./components/ShopOwnerList";

function App(){
  const [owners, setOwners] = useState([]);
  useEffect(()=>{
    const raw = localStorage.getItem("shopOwners_v1");
    if(raw) setOwners(JSON.parse(raw));
  },[]);
  useEffect(()=>{
    localStorage.setItem("shopOwners_v1", JSON.stringify(owners));
  },[owners]);

  function addOwner(o){
    setOwners(prev=>[o,...prev]);
  }
  function updateOwner(id, newData){
    setOwners(prev => prev.map(p => p.id===id ? {...p,...newData} : p));
  }
  function removeOwner(id){
    setOwners(prev => prev.filter(p => p.id !== id));
  }

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main">
        <div className="container">
          <Topbar />
          <div style={{height:18}} />
          <DashboardCards ownersCount={owners.length}/>
          <div style={{height:16}} />
          <div className="card" style={{marginBottom:16}}>
            <h3 style={{margin:0}}>Add Shop Owner</h3>
            <p className="small-muted" style={{marginTop:6}}>Create a shop owner record — it will be saved to browser storage.</p>
            <div style={{height:12}} />
            <ShopOwnerForm onAdd={addOwner}/>
          </div>

          <div className="card" style={{marginTop:12}}>
            <h3 style={{margin:0}}>Shop Owner List</h3>
            <p className="small-muted" style={{marginTop:6}}>Manage existing owners — edit or delete a record.</p>
            <div style={{height:12}} />
            <ShopOwnerList owners={owners} onDelete={removeOwner} onUpdate={updateOwner}/>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
