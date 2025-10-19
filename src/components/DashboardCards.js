import React from "react";
import StorefrontIcon from "@mui/icons-material/Storefront";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

export default function DashboardCards({ownersCount=0}){
  return (
    <div className="grid-3">
      <div className="card">
        <div className="flex" style={{justifyContent:"space-between"}}>
          <div>
            <div className="small-muted">Shop Owners</div>
            <div style={{fontSize:22, fontWeight:700}}>{ownersCount}</div>
            <div className="small-muted" style={{marginTop:8}}>Total registered shop owners</div>
          </div>
          <div style={{alignSelf:"center"}}>
            <div style={{background:"#e8f0ff", padding:10, borderRadius:12}}>
              <StorefrontIcon style={{color:"#1976d2"}}/>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div>
          <div className="small-muted">New This Month</div>
          <div style={{fontSize:22, fontWeight:700}}>+{Math.max(2, Math.floor(Math.random()*10))}</div>
          <div className="small-muted" style={{marginTop:8}}>Recent signups</div>
        </div>
      </div>

      <div className="card">
        <div>
          <div className="small-muted">Actions</div>
          <div style={{marginTop:6}}>
            <button className="button">Export</button>
            <span style={{width:8, display:"inline-block"}}/>
            <button className="action-btn">Settings</button>
          </div>
        </div>
      </div>
    </div>
  );
}
