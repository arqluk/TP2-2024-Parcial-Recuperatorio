import express from "express"
import ReservationsRoutes from "./routes/reservations.route.js"

const app = express()
const PORT = 8080

app.use(express.urlencoded({ extended: true }))
app.use(express.json())

// endpoint para prueba del servidor
// app.get("/", (req, res) => {
//     res.send("Servidor funcionando ok")
// })

app.use("/", new ReservationsRoutes().start())

app.listen(PORT, () => console.log(`Server running on: http://localhost:${PORT}`))
app.on("Error", (err) => { console.log("Ha ocurrido un error en el servidor: ", err) })