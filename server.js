const express=require("express")
function csum(a,b){
    let c=a+b;
    return c;
}
function sum(n){
    let ans1=0;
    for(let i=0;i<=n;i++){
        ans1+=i;
    }
    return ans1;
}
// req>request res>response
const app=express()

app.get('/',function(req,res){
   const a = Number(req.query.a);  
   const b = Number(req.query.b);  
   const ans = csum(a, b);
   res.send("Sum is " + ans);
})

app.get('/about',function(req,res){
    const n=req.query.n;
    const ans1=sum(n)
    res.send(ans1)
})

app.listen(3000)



// const fs = require("fs");

// fs.readFile("new.txt", "utf-8", function(err, data) {
//     if (err) {
//         console.error("❌ Error reading file:", err);
//     } else {
//         console.log("📄 File contents:\n" + data);
//     }
// });

