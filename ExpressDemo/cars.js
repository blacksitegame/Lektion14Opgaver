import express from 'express'
const router = express.Router()

let audiModels = ['a1', 'a2', 'a3', 'a4', 'a6', 'a8']

router.get('/', (request, response)=>{
    response.json({brands:['BMW', 'MERCEDES-BENZ', 'AUDI', 'PORCHE', 'VW']})
})

router.get('/:brand/models', (request, response)=>{
    const brand = request.params.brand
    if (brand == 'AUDI') {
        response.render('index', {title: 'Velkommen til Audi modeller', models: audiModels})

        /*response.json({brand: 'AUDI',
            models: audiModels})
        */
    } else {
    response.json('Desværre, vi viser kun AUDI')
    }
})

router.post('/addmodel', (request,response)=>{
    const newModel = request.body.carmodel
    audiModels.push(newModel)
    response.send(`Tak for det. Der er oprettet en ${newModel} model`)
})

export default router