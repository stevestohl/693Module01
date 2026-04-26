import express from 'express'
const app = express()


app.use(express.static('public'))

// Rout default '/' request to the index.html
app.get('/',  (req, res) => {
    res.sendFile('index.html', {root: 'public'})
})

// Listen on port 5000
app.listen(5000, () => {
    console.log('Server running on port 5000')
})



