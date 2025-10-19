import React, {useState} from "react";
import { v4 as uuidv4 } from "uuid";

export default function ShopOwnerForm({onAdd}){
  const [name,setName] = useState("");
  const [shop,setShop] = useState("");
  const [email,setEmail] = useState("");
  const [mobile,setMobile] = useState("");

  function submit(e){
    e.preventDefault();
    if(!name || !shop) return alert("Please enter name and shop name");
    const newOwner = {
      id: uuidv4(),
      name, shop, email, mobile,
      createdAt: new Date().toISOString()
    };
    onAdd(newOwner);
    setName(""); setShop(""); setEmail(""); setMobile("");
  }

  return (
    <form onSubmit={submit}>
      <div className="form-row">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Owner name" />
        <input value={shop} onChange={e=>setShop(e.target.value)} placeholder="Shop name" />
      </div>
      <div className="form-row">
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email (optional)" />
        <input value={mobile} onChange={e=>setMobile(e.target.value)} placeholder="Mobile (optional)" />
      </div>
      <div style={{display:"flex", justifyContent:"flex-end"}}>
        <button type="submit" className="button">Add Owner</button>
      </div>
    </form>
  );
}
