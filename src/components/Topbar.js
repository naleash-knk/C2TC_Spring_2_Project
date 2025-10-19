import React from "react";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

export default function Topbar(){
  return (
    <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
      <div className="topbar-title">Shop Owner Dashboard</div>
      <div style={{display:"flex", alignItems:"center", gap:12}}>
        <div className="small-muted">Welcome, Admin</div>
        <div style={{display:"flex", alignItems:"center", gap:8, padding:"8px 10px", borderRadius:8, background:"#fff"}}>
          <AccountCircleIcon style={{color:"#1976d2"}}/>
          <div style={{fontWeight:600}}>Admin</div>
        </div>
      </div>
    </div>
  );
}
