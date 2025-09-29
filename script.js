import express from 'express';
import fs from 'fs'
const app = express();
app.use(express.json());
// const books = [
//     {id:1,bookname:"react"},
//      {id:2,bookname:"javascript"},
//      {id:3,bookname:"express"}

// ];

app.get('/books', (req, res) => {
  
    res.setHeader('Content-Type', 'application/json');
   const readbook=  fs.readFileSync("books.json",{encoding:'utf8',flag:'r'})
    res.json(JSON.parse(readbook));
    console.log(readbook)

});



 app.get('/books/:id', (req, res) => {
  const id= parseInt(req.params.id)
   
   const readbook=  fs.readFileSync("books.json",{encoding:'utf8',flag:'r'})
    const responceData= JSON.parse(readbook);
  

    const filterData=responceData.filter((item)=>{
        if(item.id===id){
            return item;
        }
    })
    res.json(filterData)

});

app.post('/books',(req,res)=> {
    const reqBody = req.body
    console.log(reqBody);
    const data = fs.readFileSync('books.json');
    const responseData = JSON.parse(data);
    responseData.push(reqBody);
    fs.writeFileSync('books.json', JSON.stringify(responseData));
    res.send(reqBody);
})
app.delete('/books/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    const data = fs.readFileSync('books.json');
    const responseData = JSON.parse(data);
    const index = responseData.findIndex((item) => item.id === id);
    responseData.splice(index,1)
    fs.writeFileSync('books.json', JSON.stringify(responseData));
    res.send({
        message:"Book deleted"
    });


});

app.put('/books/:id',(req,res)=>{
    const reqid = parseInt(req.params.id);
    const reqbody=req.body

    const data = fs.readFileSync('books.json');
    const responseData = JSON.parse(data);

    let filterData = responseData.filter((item) =>{
        if(item.id===reqid){
            return item;
        }
    });
    filterData ={...filterData[0],...reqbody};
    const index=responseData.findIndex((item)=>item.id===reqid)
     responseData[index]=filterData
    fs.writeFileSync('books.json', JSON.stringify(responseData));
    res.send(reqbody);


});

app.listen(3001, () => {

    console.log('Server is running on http://localhost:3001');
});