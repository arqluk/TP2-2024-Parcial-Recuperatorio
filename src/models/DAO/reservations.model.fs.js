import fs from "fs"

class ReservationsFsModel {
    constructor() {
        this.reservations = "reservations.json"
    }

    reservationsWelcome = async () => {
        return "Bienvenidos a Reservations"
    }

    postReservations = async (reservation) => {
        // Leer el archivo reservations.json
        let reservationsJs = await fs.promises.readFile(this.reservations, "utf-8");

        // Convertir el string en un array de objetos
        reservationsJs = JSON.parse(reservationsJs);

        // Asignar un nuevo id a la transaccion
        if (reservationsJs.length < 1) {
            reservation.id = 1
        } else {
            reservation.id = reservationsJs[reservationsJs.length - 1].id + 1
        }

        // Agregar la nueva transaccion al array
        reservationsJs.push(reservation);

        // Escribir el array actualizado de vuelta al archivo reservations.json
        await fs.promises.writeFile(this.reservations, JSON.stringify(reservationsJs, null, 2))

        return reservation;
    }

    getAllReservations = async () => {
        return await fs.promises.readFile(this.reservations, "utf-8")
    }

    getReservationsCant = async () => {
        let reservationsJs = await fs.promises.readFile(this.reservations, "utf-8")
        reservationsJs = JSON.parse(reservationsJs)
        const totalPersons = reservationsJs.reduce((acumulator, nextReservation) => acumulator + nextReservation.cantidadPersonas, 0)
        console.log("CANT PERSONAS: ", totalPersons)
        let disponibilidad = ""
        totalPersons < 20 ? disponibilidad = "ALTA" : disponibilidad = "BAJA"
        return `Cantidad de personas en reserva: ${totalPersons}. Disponibilidad del lugar: ${disponibilidad}`
    }

    deleteReservations = async (identificador) => {
        let reservationsJs = await fs.promises.readFile(this.reservations, "utf-8")
        reservationsJs = JSON.parse(reservationsJs)
        const index = reservationsJs.findIndex((Reservation) => Reservation.id == identificador)
        if (index == -1) throw Error("de la reserva no existe.")
        reservationsJs.splice(index, 1)
        await fs.promises.writeFile(this.reservations, JSON.stringify(reservationsJs, null, 2))
        return "La reserva fue eliminada exitosamente"
    }
}

export default ReservationsFsModel 

