import express, { urlencoded } from 'express'
import path from 'path'

const app = express()
app.use(urlencoded({extended:true}))
app.use(express.static(path.resolve('.')))
app.use(express.json())



app.get('/',(req,res)=>{
    res.sendFile(path.resolve('main.html'))
})


app.post('/contect',(req,res)=>{
    // res.json({message:req.body})
    res.send('The fille send success')
})






app.listen(3001,()=>{
    console.log("HI")
})




