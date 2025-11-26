import Factory from "../models/Factory.js"

class ReservationsService {
    constructor() {
        // this.model = Factory.get("MS")
        this.model = Factory.get("FS")
    }

    ReservationsWelcome = async () => {
        const msg = await this.model.ReservationsWelcome()
        return msg
    }

    postReservations = async (reservation) => {
        const newReservation = await this.model.postReservations(reservation)
        return newReservation
    }

    getAllReservations = async () => {
        const Reservations = await this.model.getAllReservations()
        return Reservations
    }

    getReservationsCant = async () => {
        const cantReservations = await this.model.getReservationsCant()
        return cantReservations
    }

    deleteReservations = async (identificador) => {
        try {
            return this.model.deleteReservations(identificador) 
        } catch (error) {
            throw error
        }
        
    }
}

export default ReservationsService 

