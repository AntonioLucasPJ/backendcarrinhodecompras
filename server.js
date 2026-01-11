import express, { text } from 'express'
import cors from 'cors'
const app = express()
app.use(cors())
app.use(express.json())
let listaitens = []
let listacupom = [
    {
        cupon: "CUMPON20",
        valor: 0.20
    },
    {
        cupon: "CUMPON30",
        valor: 0.30
    }
]
const PORT = 3005
app.get("/itens", (req, res) => {
    res.status(200).json(listaitens)
})
app.post('/cumpons/:id', (req, res) => {
    const { id } = req.params
    let item = listacupom.find((item) => item.cupon == id)
    if(item== undefined){
        res.status(404).json({message:"Cupon não encontrado"})
    }
    if (item.cupon == id) {
        res.status(200).send({item})
    } else {
        res.status(422).json({ message: 'Cupom não encontrado!' })

    }
})
app.post('/itens', (req, res) => {
    const { id, produto, categoria, preco, quantidade } = req.body;
    listaitens.push({
        id: id,
        produto: produto,
        categoria: categoria,
        preco: preco,
        quantidade: quantidade
    })
    res.status(201).json({ produto, categoria })
})

//Delete 
app.delete('/itens/:id', (req, res) => {
    const { id } = req.params
    let indice = listaitens.findIndex(item => item.id == id)
    if (indice !== -1) {
        listaitens.splice(indice, 1)
    }
    res.status(200).send("Item deletado da lista")
})
//
app.put('/itens/:id', (req, res) => {
    const { id } = req.params;
    const { produto, categoria, preco, quantidade } = req.body;
    console.log(listaitens)
    let index = listaitens.findIndex(item => item.id == id)
    if (index !== -1) {
        listaitens[index].produto = produto
        listaitens[index].categoria = categoria
        listaitens[index].preco = preco
        listaitens[index].quantidade = quantidade

    }
    console.log(listaitens)
    res.status(201).send("Dados atualizados na api")
})
app.listen(PORT, () => {
    console.log(`Servidor run! in PORT ${PORT}`)
})