import express from 'express'
const app = express()
import carsRouter from './cars.js'
import bodyParser from 'body-parser'

app.set('view engine', 'pug')

//Middleware
app.use(express.static('assets'))
// de næste to middleware er for at 'se' postrequests postdata
app.use(bodyParser.urlencoded({extended: true}))
app.use(bodyParser.json())

// mount en router i /cars endpointet
app.use('/cars', carsRouter)

app.get('/', (request, response)=>{
    // der kan komme masser af kode her
    response.redirect('/home.html')
})

app.use((request, response, next)=>{
    response.status(404).send('You lost!')
})

app.listen(8080, (error)=>{
    console.log("🚉")
})