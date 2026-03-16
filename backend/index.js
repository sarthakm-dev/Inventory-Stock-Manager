import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';

const app = express();
app.use(express.json());
app.use(cors({origin:'*'}));

const db = new sqlite3.Database('inventory.db',(err)=>{
    if(err) console.error("DB connection failed",err);
    else console.log("DB Connected..");
});

db.run(`CREATE TABLE  IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    quantity INTEGER DEFAULT 0
)`);

app.get('/items',(req,res)=>{
    db.all(`SELECT * from items`,[],(err,rows)=>{
        if(err) return res.status(500).json(err);
        res.status(200).json(rows);
    });

});

app.put('/items/:id',(req,res)=>{
    const {id} = req.params;
    const {quantity} = req.body;
    db.run(`UPDATE items SET quantity = (?) WHERE id=(?)`,[quantity,id],(err)=>{
        if(err) return res.status(500).json(err);
        res.status(201).json({quantity});
    });

});

app.post('/items',(req,res)=>{
    const {name,quantity} = req.body;
    db.run(`INSERT INTO items (name,quantity) VALUES (?,?)`,[name,quantity],(err)=>{
        if(err) return res.status(500).json(err);
        res.status(201).json({name,quantity});
    });
});

app.delete('/items/:id',(req,res)=>{
    const {id} = req.params;
    db.run('DELETE FROM items WHERE id=?',[id],(err)=>{
        if(err) return res.status(500).json(err);
        res.status(201).json({message:"Deleted"});
    });
});


app.listen(5000,()=>{
    console.log("App running on port 3000");
})