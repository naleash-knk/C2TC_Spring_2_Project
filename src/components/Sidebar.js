import React from "react";
import HomeIcon from "@mui/icons-material/Home";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";

export default function Sidebar(){
  return (
    <aside className="sidebar">
      <div className="small-muted" style={{marginBottom:12}}>Dashboard</div>

      <div className="menu-item">
        <HomeIcon fontSize="small"/> <div>Overview</div>
      </div>

      <div className="menu-item">
        <PeopleIcon fontSize="small"/> <div>Shop Owners</div>
      </div>

      <div className="menu-item">
        <SettingsIcon fontSize="small"/> <div>Settings</div>
      </div>

      <div style={{height:14}} />
      <div style={{fontSize:13,color:"#6b7280"}}>Quick Actions</div>
      <div style={{height:10}} />
      <div className="menu-item" style={{background:"#f5f8ff", border:"1px solid #e8f0ff"}}>+ Add Owner</div>
    </aside>
  );
}
