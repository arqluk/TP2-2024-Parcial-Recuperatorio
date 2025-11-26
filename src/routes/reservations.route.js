import ReservationsController from "../controllers/reservations.controller.js"
import express from "express"

class ReservationsRoutes {
    constructor() {
        this.router = express.Router()
        this.controller = new ReservationsController()
    }

    start() {
        this.router.get("/", this.controller.ReservationsWelcome)
        this.router.post("/reservations", this.controller.postReservations)
        this.router.get("/reservations", this.controller.getAllReservations)
        this.router.get("/reservations/cantidad", this.controller.getReservationsCant)
        this.router.delete("/reservations/delete/:id", this.controller.deleteReservations)
        return this.router
    }
}

export default ReservationsRoutes 