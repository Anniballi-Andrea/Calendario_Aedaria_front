import { useAuth } from "../context/AuthContext";
import { useResource } from "../context/ResourceContext";
import InitiativeInput from "./InitiativeImput";

export default function InitiativeCards({ name, player, editedPlayers, handlePlayerChange, changePlayer, openRemoveModal }) {

    const { isMaster } = useResource()


    return (
        <div className="row g-2 card-body ">

            {!isMaster ?
                (<>
                    <div className="col-4 col-xl-4 d-flex flex-column align-items-center ">

                        <label className="form-label mb-1 invisible">Nome</label>
                        <span className="fw-bold ">
                            {name}
                        </span>

                    </div>
                    <div className="col-4 col-xl-4 d-flex flex-column align-items-center">
                        <InitiativeInput player={player} editedPlayers={editedPlayers} handlePlayerChange={handlePlayerChange} field={"initiative"} label={"Init"} />
                    </div>
                    <div className="col-4 col-xl-4 d-flex flex-column align-items-center">
                        <InitiativeInput player={player} editedPlayers={editedPlayers} handlePlayerChange={handlePlayerChange} field={"dex"} label={"Dex"} />
                    </div>


                </>) : (
                    <>



                        <div className="col-3 col-xl-2  ">
                            <label className="form-label mb-1 invisible">Nome</label>
                            <span className="fw-bold ">
                                {name}
                            </span>
                        </div>
                        <div className="col-3 col-xl-2 d-flex flex-column align-items-center">
                            <InitiativeInput player={player} editedPlayers={editedPlayers} handlePlayerChange={handlePlayerChange} field={"initiative"} label={"Init"} />
                        </div>

                        <div className="col-3 col-xl-2 d-flex flex-column align-items-center">
                            <InitiativeInput player={player} editedPlayers={editedPlayers} handlePlayerChange={handlePlayerChange} field={"dex"} label={"Dex"} />
                        </div>

                        <div className="col-3 col-xl-2 d-flex flex-column align-items-center">
                            <InitiativeInput player={player} editedPlayers={editedPlayers} handlePlayerChange={handlePlayerChange} field={"priority"} label={"Priorità"} />
                        </div>



                        <div className="col-12 col-md-2 d-none d-lg-flex align-items-end">
                            <div className="d-flex align-items-center">
                                <div className="me-2">
                                    <button
                                        type="button"
                                        className="btn btn-success btn-sm"
                                        onClick={() => changePlayer(player)}
                                    >
                                        Salva
                                    </button>
                                </div>

                                <div>
                                    <button
                                        type="button"
                                        className="btn btn-danger btn-sm"
                                        onClick={() => openRemoveModal(player)}
                                    >
                                        Rimuovi
                                    </button>
                                </div>

                            </div>

                        </div>




                    </>)}
        </div>
    )



}