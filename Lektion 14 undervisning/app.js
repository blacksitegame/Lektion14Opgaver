
//npm install express
import express, { response } from 'express'
const app = express()

import carsRouter from './cars.js'
import bodyParser from 'body-parser'

//npm install pug. (Hvis man gerne ville bruge pug) Skal også bruge en views mappe
app.set('view engine', 'pug')

//Middleware
app.use(express.static('assets'))

app.use(bodyParser.urlencoded({extended: true}))
app.use(bodyParser.json())
app.use('/cars',carsRouter)

app.get('/', (request,response) => {
    response.redirect('/home.html')
})

/*app.use((request,response,next) =>{
    response.status(404).send('404')
})
*/

app.listen(8080,(error) =>{
    console.log("Let'se goo")
})