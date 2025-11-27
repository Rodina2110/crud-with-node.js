const express = require("express")
const mysql = require("mysql")
const app = express();
const ejs = require("ejs")
const port = 8000;
app.use(express.json());

app.set("view engine" , "ejs")
app.set("views", "views")
const conn = mysql.createConnection(
    {
        database:"express_crud",
        user: "root",
        password:"",
        host:"localhost"
    }
)
app.listen(port,()=>{
    console.log(`listening on port ${port}`)
})

// get all products:

app.get("/products",(req,res)=>{
    const sql = "SELECT * FROM products";
    conn.query(sql, (error,data)=>{
        if (req.headers.accept && req.headers.accept.includes("text/html")){
            res.render("index",{data})
        }else{
            res.json({"all data": data}).status(200).send();
        }
        
        
    });
})

app.post("/products", (req,res)=>{
    let title = req.body.title;
    let price = req.body.price;
    let description = req.body.description;
    let values = [title,price,description];

    let sql = "INSERT INTO products( title, price, description) VALUES (?)"
    conn.query(sql,[values],(error,data)=>{
        res.status(201).send()
    })
})

app.put("/products/:id", (req,res)=>{
    let id = req.params.id
    let title = req.body.title;
    let price = req.body.price;
    let description = req.body.description;
    let values = [title,price,description,id];

    let sql = "UPDATE products SET title= ?,price= ?,description= ? WHERE id = ?"
    conn.query(sql,values,(error,data)=>{
        res.json({"message": "product updated successfully!"}).status(200).send()
    })
})

app.delete("/products/:id",(req,res)=>{
    let id = +req.params.id
    let sql = "DELETE FROM products WHERE id = ?"
    conn.query(sql,[id],(error,data)=>{
        res.json({"message": "product deleted successfully!"}).status(200).send()
    })
})