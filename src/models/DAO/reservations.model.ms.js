class ReservationsMsModel {
    constructor() {
        this.reservations = [
            { id: 1, nombreCliente: "Juan Perez", fecha: "25/11/2025", hora: "20hs", cantidaPersonas: 3 }
        ]
    }

    reservationsWelcome = async () => {
        return "Bienvenidos a Reservations"
    }

    postReservations = async (reservation) => {
        if (this.reservations.length < 1) {
            reservation.id = 1
        } else {
            reservation.id = this.reservations[this.reservations.length - 1].id + 1
        }
        this.reservations.push(reservation)
        return reservation
    }

    getAllReservations = async () => {
        return await this.reservations
    }

    getReservationsCant = async () => {
        const totalPersons = this.reservations.reduce((acumulator, nextReservation) => acumulator + nextReservation.cantidaPersonas, 0)
        let disponibilidad = ""
        totalPersons < 20 ? disponibilidad = "ALTA" : disponibilidad = "BAJA"
        return `Cantidad de personas en reserva: ${totalPersons}. Disponibilidad del lugar: ${disponibilidad}`
    }

    deleteReservations = async (identificador) => {
        const index = this.reservations.findIndex((reservation) => reservation.id == identificador)
        if (index == -1) throw Error("El id de la reserva no existe.")
        this.reservations.splice(index, 1)
        return "La reserva fue eliminada exitosamente"
    }

}

export default ReservationsMsModel 

