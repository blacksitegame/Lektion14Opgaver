import express, { request, response } from 'express'
const router = express.Router()

let audiModels = ['TT','A1','A2','A3','A4','A6','A8'];

router.get('/',(request,response) =>{
    response.json({brands:['BMW','Mercedes-Benz','AUDI','Porsche','VW']})
})

router.get('/:brand/models',(request,response) =>{
    const brand = request.params.brand
    if(brand == 'AUDI'){
        //response.json({barnd: 'AUDI', models: audiModels})
        response.render('index',{title: 'Velkommen til noget', models: audiModels})

    }else{
        //response.json('No AUDIS :-(')
        response.render('index',{title: 'Det var ikke audi :-(('})
    }
})

router.post('/addmodel',(request,response) =>{
    const newModel = request.body.carmodel
    audiModels.push(newModel)
    response.send(`Tak for det. Der er oprettet en ${newModel} model`)
})

export default router