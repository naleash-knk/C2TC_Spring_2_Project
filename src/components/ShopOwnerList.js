import React, {useState} from "react";

function Row({o, onDelete, onSave}){
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({...o});

  function save(){
    onSave(o.id, form);
    setEditing(false);
  }

  return (
    <tr>
      <td style={{width:220}}>
        {editing ? <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/> : <strong>{o.name}</strong>}
        <div className="small-muted">{o.shop}</div>
      </td>
      <td>
        {editing ? <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/> : (o.email || <span className="small-muted">—</span>)}
      </td>
      <td>
        {editing ? <input value={form.mobile} onChange={e=>setForm({...form,mobile:e.target.value})}/> : (o.mobile || <span className="small-muted">—</span>)}
      </td>
      <td style={{whiteSpace:"nowrap"}}>
        {editing ? (
          <>
            <button className="action-btn" onClick={save}>Save</button>
            <span style={{width:6}}/>
            <button className="action-btn" onClick={()=>setEditing(false)}>Cancel</button>
          </>
        ) : (
          <>
            <button className="action-btn" onClick={()=>setEditing(true)}>Edit</button>
            <span style={{width:6}}/>
            <button className="action-btn" onClick={()=>{ if(window.confirm("Delete this owner?")) onDelete(o.id) }}>Delete</button>
          </>
        )}
      </td>
    </tr>
  );
}

export default function ShopOwnerList({owners, onDelete, onUpdate}){
  const [query,setQuery] = useState("");
  const filtered = owners.filter(o => 
    o.name.toLowerCase().includes(query.toLowerCase()) ||
    o.shop.toLowerCase().includes(query.toLowerCase()) ||
    (o.email || "").toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <div style={{display:"flex", justifyContent:"space-between", marginBottom:12}}>
        <input placeholder="Search by name/shop/email" value={query} onChange={e=>setQuery(e.target.value)} style={{padding:10, borderRadius:8, border:"1px solid #e6e9ef", width:350}}/>
        <div className="small-muted">{owners.length} total</div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty card">No owners yet — add some using the form above.</div>
      ) : (
        <table className="list-table">
          <thead>
            <tr>
              <th>Owner</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(o => (
              <Row key={o.id} o={o} onDelete={onDelete} onSave={onUpdate}/>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
