const express = require('express')
const app = express();
app.use(express.json()) // for parsing application/json
app.use(express.urlencoded({ extended: true })) // for parsing application/x-www-form-urlencoded
let users = []
app.get(('/'), (req, res, next) => {
    const { userEmial, userPassword } = req.body;
    if (userPassword.length > 5) {
        let userData = {
            userEmial,
            userPassword
        }

        users.push(userData);
        res.send(users);
    } else {

        res.send("Password lenght Atlest 5")
    }
})
app.listen((3000), () => {
    console.log("Server is running")
})