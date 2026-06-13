const express=require('express');
const app=express();
app.get('/api/products',(req,res)=>res.json([{id:1,name:'Sample Product'}]));
app.listen(5000,()=>console.log('Server running'));
