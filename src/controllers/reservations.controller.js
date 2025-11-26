import ReservationsService from "../services/Reservations.service.js"

class ReservationsController {
    constructor() {
        this.service = new ReservationsService()
    }

    ReservationsWelcome = async (req, res) => {
        const msg = await this.service.ReservationsWelcome()
        res.send(msg)
    }

    postReservations = async (req, res) => {
        const Reservation = req.body
        const newReservation = await this.service.postReservations(Reservation)
        res.send(newReservation)
    }

    getAllReservations = async (req, res) => {
        const Reservations = await this.service.getAllReservations()
        res.send(Reservations)
    }

    getReservationsCant = async (req, res) => {
        const cantReservations = await this.service.getReservationsCant()
        res.send(cantReservations)
    }

    // deleteReservations = async (req, res) => {
    //     const { id } = req.params
    //     const deleteReservation = await this.service.deleteReservations(id)
    //     res.send(deleteReservation)
    // }

    deleteReservations = async (req, res) => {
        try {
            const { id } = req.params
            const deleteReservation = await this.service.deleteReservations(id)
            res.send(deleteReservation) 
        } catch (error) {
            res.send({ errorMsg: error.message}) 
        }
        
    }
}

export default ReservationsController
