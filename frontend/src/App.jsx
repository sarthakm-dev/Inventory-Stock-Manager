import { useState } from "react";
import "./App.css";
import axios from 'axios';
import { useEffect } from "react";
function App() {
  const [data,setData] = useState([]);
  const [input,setInput] = useState("");
  const [quantity,setQuantity] = useState(0);
  async function fetchItems(){
    const res = await axios.get('http://localhost:5000/items');
    setData(res.data);
  }
  async function addItem(){
    if(quantity<=0){
      alert("Quantity cannot be less than 0");
      return;
    }
    if(input===""){
      alert("name cannot be null");
      return;
    }
    console.log(input,quantity);
    const name=quantity;
    await axios.post('http://localhost:5000/items',{name,quantity});
    setInput("");
    setQuantity(0);
    fetchItems();
  }
  async function increment(id,newQuantity) {
    await axios.put(`http://localhost:5000/items/${id}`,{quantity:newQuantity});
    setData(prev=>prev.map(item=>item.id===id?{...item,quantity:newQuantity}:item));
  } 
  async function deleteItem(id) {
    await axios.delete(`http://localhost:5000/items/${id}`);
    setData(prev=>prev.filter(item=>item.id!==id));
  }
  async function decrement(id,newQuantity) {
    if(newQuantity<=0){
      deleteItem(id);
      return;
    }
    await axios.put(`http://localhost:5000/items/${id}`,{quantity:newQuantity});
    setData(prev=>prev.map(item=>item.id===id?{...item,quantity:newQuantity}:item));
  } 
  useEffect(()=>{
    const loadItems = async()=>{
      try {
        const res = await axios.get('http://localhost:5000/items');
        setData(res.data);
      } catch (err) {
        console.log(err);
      }
    }
    loadItems();
  },[])
  return (
    <>
      <h1>Inventory management System</h1>
      <div>
        <label>Add Item </label>
        <input type="text" value={input} onChange={(e)=>setInput(e.target.value)}/>
        <label>Quantity </label>
        <input type="number" value={quantity} onChange={(e)=>setQuantity(e.target.value)}></input>
        <button onClick={addItem}>Add</button>
      </div>

      <div>
        <table>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Quantity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item)=>(
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
                <td>
                  <button onClick={()=>increment(item.id,item.quantity+1)}>+</button>
                  <button onClick={()=>decrement(item.id,item.quantity-1)}>-</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default App;
