import ReservationsMsModel from "./DAO/reservations.model.fs.js"
import ReservationsFsModel from "./DAO/reservations.model.fs.js"

class Factory {
    static get(persistence) {
        switch (persistence) {
            case "MS":
                console.log("Persistiendo en la memoria del Servidor.")
                return new ReservationsMsModel();
            case "FS":
                console.log("Persistiendo en la memoria de File System.")
                return new ReservationsFsModel();
            default:
                console.log("Persistiendo en la memoria por default.")
                return new ReservationsMsModel();
        }
    }
}

export default Factory 