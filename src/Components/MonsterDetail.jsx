import { useNavigate } from "react-router-dom";
import SafeHtml from "./SafeHtml";
import api from "../api/axiosConfig";
import { useAuth } from "../context/AuthContext";

export default function MonsterDetail({
    selectedMonster,
    setSelectedMonster,
    setShowDetail,
    setMonsterDetail
}) {

    const { isAdmin } = useAuth();
    const navigate = useNavigate()

    function deleteTrait(traitId) {

        if (!window.confirm("Vuoi eliminare questo tratto?")) {
            return;
        }

        api.delete(
            `${import.meta.env.VITE_API_URL}/trait/${traitId}`
        )
            .then(() => {
                setMonsterDetail({
                    ...selectedMonster,
                    traits: selectedMonster.traits.filter(
                        (trait) => trait.id !== traitId
                    )
                });
            })
            .catch((error) => {

                console.error(
                    "Errore nell'eliminazione del tratto:",
                    error
                );
            });
    }

    function deleteAction(actionId) {

        if (!window.confirm("Vuoi eliminare questa azione?")) {
            return;
        }

        api.delete(
            `${import.meta.env.VITE_API_URL}/action/${actionId}`
        )
            .then(() => {

                setMonsterDetail({
                    ...selectedMonster,
                    actions: selectedMonster.actions.filter(
                        (action) => action.id !== actionId
                    )
                });
            })
            .catch((error) => {

                console.error(
                    "Errore nell'eliminazione dell'azione:",
                    error
                );
            });
    }
    function deleteBonusAction(bonusActionId) {

        if (!window.confirm("Vuoi eliminare questa azione bonus?")) {
            return;
        }

        api.delete(
            `${import.meta.env.VITE_API_URL}/bonus-action/${bonusActionId}`
        )
            .then(() => {


                setMonsterDetail({
                    ...selectedMonster,
                    bonusActions: selectedMonster.bonusActions.filter(
                        (bonusAction) =>
                            bonusAction.id !== bonusActionId
                    )
                });
            })
            .catch((error) => {

                console.error(
                    "Errore nell'eliminazione dell'azione bonus:",
                    error
                );
            });
    }

    function deleteReaction(reactionId) {

        if (!window.confirm("Vuoi eliminare questa reazione?")) {
            return;
        }

        api.delete(
            `${import.meta.env.VITE_API_URL}/reaction/${reactionId}`
        )
            .then(() => {


                setMonsterDetail({
                    ...selectedMonster,
                    reactions: selectedMonster.reactions.filter(
                        (reaction) =>
                            reaction.id !== reactionId
                    )
                });
            })
            .catch((error) => {

                console.error(
                    "Errore nell'eliminazione della Reazione:",
                    error
                );
            });
    }
    function deleteLegendAction(legendActionId) {

        if (!window.confirm("Vuoi eliminare questa azione leggendaria?")) {
            return;
        }

        api.delete(
            `${import.meta.env.VITE_API_URL}/legend-action/${legendActionId}`
        )
            .then(() => {


                setMonsterDetail({
                    ...selectedMonster,
                    legendActions: selectedMonster.legendActions.filter(
                        (legendAction) =>
                            legendAction.id !== legendActionId
                    )
                });
            })
            .catch((error) => {

                console.error(
                    "Errore nell'eliminazione dell' azione leggendaria:",
                    error
                );
            });
    }


    if (!selectedMonster) {
        return null;
    }

    return (
        <div className="col-12 col-lg-7 mt-3">
            <div className="row justify-content-center">
                <div className="col-12 col-lg-8 card mt-3">

                    <div className="card-header text-center position-relative">

                        <h5>
                            {selectedMonster.name}
                        </h5>

                        <div>


                            {selectedMonster.type && (
                                <span className="badge text-bg-secondary ">
                                    {selectedMonster.type}
                                </span>
                            )}
                            {selectedMonster.size && (
                                <span className="badge text-bg-primary ms-2">
                                    {selectedMonster.size}
                                </span>
                            )}
                        </div>

                        <button
                            type="button"
                            className="btn btn-close position-absolute top-0 end-0 m-2"
                            onClick={() => {
                                setShowDetail(false);
                                setSelectedMonster(null);
                                setMonsterDetail(null);
                            }}
                            aria-label="Chiudi"
                        />

                    </div>

                    <div className="card-body left-item-vh mb-3">

                        <div className="row">

                            <div className="col-12 col-md-6  mt-2">

                                <div><strong>CA: </strong>{selectedMonster.armorClass}</div>
                            </div>

                            {selectedMonster.initiative !== null &&
                                selectedMonster.initiative !== undefined && (
                                    <div className="col-12 col-md-6 mt-2">

                                        <div><strong>Iniziativa: </strong>{selectedMonster.initiative}</div>
                                    </div>
                                )}


                            <div className="col-12 mt-2">

                                <div><strong>PF: </strong>{selectedMonster.lifePoint}</div>
                            </div>

                            <div className="col-12 mt-2">

                                <div><strong>Movimento: </strong>{selectedMonster.moviment}</div>
                            </div>



                        </div>

                        <hr />



                        <div className="row">

                            <div className="col-6 col-md-4 mt-2">

                                <div><strong>FOR: </strong>{selectedMonster.strength}</div>
                            </div>

                            <div className="col-6 col-md-4 mt-2">

                                <div><strong>DES: </strong>{selectedMonster.dexterity}</div>
                            </div>

                            <div className="col-6 col-md-4 mt-2">

                                <div><strong>COS: </strong>{selectedMonster.constitution}</div>
                            </div>

                            <div className="col-6 col-md-4 mt-2">

                                <div><strong>INT: </strong>{selectedMonster.intelligence}</div>
                            </div>

                            <div className="col-6 col-md-4 mt-2">

                                <div><strong>SAG: </strong>{selectedMonster.wisdom}</div>
                            </div>

                            <div className="col-6 col-md-4 mt-2">

                                <div><strong>CAR: </strong>{selectedMonster.charisma}</div>
                            </div>

                        </div>

                        <hr />

                        <div className="row">


                            {selectedMonster.savingThrow && (
                                <div className="col-12 mt-2">

                                    <div><strong>Tiri salvezza: </strong>{selectedMonster.savingThrow}</div>
                                </div>
                            )}

                            {selectedMonster.skills && (
                                <div className="col-12  mt-2">

                                    <div>
                                        <strong>Abilità: </strong>{selectedMonster.skills}
                                    </div>
                                </div>
                            )}

                            {selectedMonster.sense && (
                                <div className="col-12 mt-2">

                                    <div>
                                        <strong>Sensi: </strong>{selectedMonster.sense}
                                    </div>
                                </div>

                            )}

                            {selectedMonster.immunity && (
                                <div className="col-12 mt-2">

                                    <div>
                                        <strong>Immunità: </strong>{selectedMonster.immunity}
                                    </div>
                                </div>
                            )}

                            {selectedMonster.resistence && (
                                <div className="col-12 mt-2">

                                    <div>
                                        <strong>Resistenze: </strong>{selectedMonster.resistence}
                                    </div>
                                </div>
                            )}

                            {selectedMonster.vulnerability && (
                                <div className="col-12 mt-2">

                                    <div>
                                        <strong>Vulnerabilità: </strong>{selectedMonster.vulnerability}
                                    </div>
                                </div>
                            )}

                            {selectedMonster.drops && (
                                <div className="col-12 mt-2">

                                    <div>
                                        <strong>Attrezzatura: </strong>{selectedMonster.drops}
                                    </div>
                                </div>
                            )}

                            <div className="col-12 mt-2">

                                {selectedMonster.challengeRating === 0.5 ? (<div><strong>Grado di Sfida: </strong>1/2{` (Exp: ${selectedMonster.exp})`}</div>)
                                    : selectedMonster.challengeRating === 0.25 ? (<div><strong>Grado di Sfida: </strong>1/4{` (Exp: ${selectedMonster.exp})`}</div>)
                                        : selectedMonster.challengeRating === 0.12 ? (<div><strong>Grado di Sfida: </strong>1/8{` (Exp: ${selectedMonster.exp})`}</div>)
                                            : (<div><strong>Grado di Sfida: </strong>{selectedMonster.challengeRating}{` (Exp: ${selectedMonster.exp})`} </div>)
                                }

                            </div>

                        </div>
                        <div className="d-flex flex-wrap gap-2 mt-4">

                            <button
                                type="button"
                                className="btn btn-sm btn-warning"
                                onClick={() => navigate(`/admin/monster/${selectedMonster.id}/tratto/create`)}
                            >
                                <i className="bi bi-plus-lg"> T</i>
                            </button>

                            <button
                                type="button"
                                className="btn btn-sm btn-warning"
                                onClick={() =>
                                    navigate(
                                        `/admin/monster/${selectedMonster.id}/azione/create`
                                    )
                                }
                            >
                                <i className="bi bi-plus-lg"> A</i>
                            </button>

                            <button
                                type="button"
                                className="btn btn-sm btn-warning"
                                onClick={() => navigate(`/admin/monster/${selectedMonster.id}/azione-bonus/create`)}
                            >
                                <i className="bi bi-plus-lg"> AB</i>
                            </button>

                            <button
                                type="button"
                                className="btn btn-sm btn-warning"
                                onClick={() => navigate(`/admin/monster/${selectedMonster.id}/reazione/create`)}
                            >
                                <i className="bi bi-plus-lg"> Re</i>
                            </button>

                            <button
                                type="button"
                                className="btn btn-sm btn-warning"
                                onClick={() => navigate(`/admin/monster/${selectedMonster.id}/azione-leggendaria/create`)}
                            >
                                <i className="bi bi-plus-lg"> AL</i>
                            </button>

                        </div>

                        {selectedMonster.traits &&
                            selectedMonster.traits.length > 0 && (
                                <>
                                    <hr />

                                    <strong>Tratti:</strong>

                                    {selectedMonster.traits.map((trait) => (
                                        <div
                                            key={trait.id}
                                            className="mt-3"
                                        >
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: trait.description
                                                }}
                                            />

                                            {isAdmin && (
                                                <div className="d-flex gap-1 mt-2">

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-primary"
                                                        onClick={() =>
                                                            navigate(
                                                                `/admin/trait/modifica/${trait.id}`
                                                            )
                                                        }
                                                        title="Modifica tratto"
                                                        aria-label="Modifica tratto"
                                                    >
                                                        <i className="bi bi-pencil"></i>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() =>
                                                            deleteTrait(trait.id)
                                                        }
                                                        title="Elimina tratto"
                                                        aria-label="Elimina tratto"
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>

                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </>
                            )}

                        {selectedMonster.actions &&
                            selectedMonster.actions.length > 0 && (
                                <>
                                    <hr />

                                    <strong>Azioni:</strong>

                                    {selectedMonster.actions.map((action) => (
                                        <div
                                            key={action.id}
                                            className="mt-3"
                                        >
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: action.description
                                                }}
                                            />
                                            {isAdmin && (
                                                <div className="d-flex gap-1 mt-2">

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-primary"
                                                        onClick={() =>
                                                            navigate(
                                                                `/admin/azione/modifica/${action.id}`
                                                            )
                                                        }
                                                        title="Modifica tratto"
                                                        aria-label="Modifica tratto"
                                                    >
                                                        <i className="bi bi-pencil"></i>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() =>
                                                            deleteAction(action.id)
                                                        }
                                                        title="Elimina tratto"
                                                        aria-label="Elimina tratto"
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>

                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </>
                            )}

                        {selectedMonster.bonusActions &&
                            selectedMonster.bonusActions.length > 0 && (
                                <>
                                    <hr />

                                    <strong>Azioni Bonus:</strong>

                                    {selectedMonster.bonusActions.map((bonusAction) => (
                                        <div
                                            key={bonusAction.id}
                                            className="mt-3"
                                        >
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: bonusAction.description
                                                }}
                                            />
                                            {isAdmin && (
                                                <div className="d-flex gap-1 mt-2">

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-primary"
                                                        onClick={() =>
                                                            navigate(
                                                                `/admin/azione-bonus/modifica/${bonusAction.id}`
                                                            )
                                                        }
                                                        title="Modifica tratto"
                                                        aria-label="Modifica tratto"
                                                    >
                                                        <i className="bi bi-pencil"></i>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() =>
                                                            deleteBonusAction(bonusAction.id)
                                                        }
                                                        title="Elimina tratto"
                                                        aria-label="Elimina tratto"
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>

                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </>
                            )}
                        {selectedMonster.reactions &&
                            selectedMonster.reactions.length > 0 && (
                                <>
                                    <hr />

                                    <strong>Reazioni:</strong>

                                    {selectedMonster.reactions.map((reactions) => (
                                        <div
                                            key={reactions.id}
                                            className="mt-3"
                                        >
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: reactions.description
                                                }}
                                            />
                                            {isAdmin && (
                                                <div className="d-flex gap-1 mt-2">

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-primary"
                                                        onClick={() =>
                                                            navigate(
                                                                `/admin/reazione/modifica/${reactions.id}`
                                                            )
                                                        }
                                                        title="Modifica tratto"
                                                        aria-label="Modifica tratto"
                                                    >
                                                        <i className="bi bi-pencil"></i>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() =>
                                                            deleteReaction(reactions.id)
                                                        }
                                                        title="Elimina tratto"
                                                        aria-label="Elimina tratto"
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>

                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </>
                            )}
                        {selectedMonster.legendActions &&
                            selectedMonster.legendActions.length > 0 && (
                                <>
                                    <hr />

                                    <strong>Azioni Leggendarie:</strong>

                                    {selectedMonster.legendActions.map((legendAction) => (
                                        <div
                                            key={legendAction.id}
                                            className="mt-3"
                                        >
                                            <div
                                                dangerouslySetInnerHTML={{
                                                    __html: legendAction.description
                                                }}
                                            />
                                            {isAdmin && (
                                                <div className="d-flex gap-1 mt-2">

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-primary"
                                                        onClick={() =>
                                                            navigate(
                                                                `/admin/azione-leggendaria/modifica/${legendAction.id}`
                                                            )
                                                        }
                                                        title="Modifica azione leggendaria"
                                                        aria-label="Modifica azione leggendaria"
                                                    >
                                                        <i className="bi bi-pencil"></i>
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() =>
                                                            deleteLegendAction(legendAction.id)
                                                        }
                                                        title="Elimina azione leggendaria"
                                                        aria-label="Elimina azione leggendaria"
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>

                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </>
                            )}

                    </div>
                </div>
            </div>
        </div>
    );
}