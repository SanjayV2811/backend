const express = require('express')
const app = express();
const cookieParser = require('cookie-parser')
const path = require('path')
const db = require('./config/mongooseConnect')
const ownerRouter = require('./routes/ownersRouter')
const userRouter = require('./routes/userRouter')
const productRouter = require('./routes/productRouter')


app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use( express.static(path.join(__dirname, 'public')))
app.set('view engine', 'ejs')

app.use('/', (req, res) => {
    res.send('API is working');
});
app.use('/owners', ownerRouter)
app.use('/users', userRouter)
app.use('/products', productRouter)


app.listen(3000, () => console.log(`Example app listening on port 3000!`))