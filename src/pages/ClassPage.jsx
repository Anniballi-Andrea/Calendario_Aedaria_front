import api from "../api/axiosConfig";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageHeader from "../Components/PageHeader";
import SubClassHeader from "../Components/SubClassHeader";
import PageSectionLeft from "../Components/PageSectionLeft";
import PageSectionRight from "../Components/PgeSectionRight";

export default function ClassPage() {

    const API_URL = `${import.meta.env.VITE_API_URL}/class`;

    const { slug } = useParams();
    const [classData, setClassData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedSubClass, setSelectedSubClass] = useState(null);
    const [selectedSkill, setSelectedSkill] = useState(null)
    const [showDetail, setShowDetail] = useState(false);
    const navigate = useNavigate()
    const [searchValue, setSearchValue] = useState("");
    const [searchQuery, setSearchQuery] = useState("")
    const [selectedLevel, setSelectedLevel] = useState(null);
    const [showImage, setShowImage] = useState(false);
    const showFeatureButton = true


    const levels = Array.from(
        { length: 20 },
        (_, index) => index + 1
    );

    function getClass() {
        setLoading(true);
        setError("");
        api
            .get(`${API_URL}/get-by-slug/${slug}`)
            .then((response) => {
                const data = response.data;
                setClassData(data);
            })
            .catch((error) => {
                console.error("Errore nel recupero della classe:", error);
                setError("Impossibile recuperare la classe.");
            })
            .finally(() => { setLoading(false); });
    }



    useEffect(() => {
        getClass();
        setSelectedSubClass(null);
        setSelectedSkill(null);
        setShowDetail(false);
    }, [slug]);

    function deleteSkill(skillId) {

        api
            .delete(`${API_URL}/skills/delete/${skillId}`)
            .then(() => {
                getClass();

                if (selectedSkill?.id === skillId) {
                    setSelectedSkill(null);
                }

            })
            .catch((error) => {

                console.error(
                    "Errore nell'eliminazione dell'abilità:",
                    error
                );

                setError("Impossibile eliminare l'abilità.");

            });
    }

    const allSkills = [
        ...(classData?.skills || []).map((skill) => ({
            ...skill,
            isSubClassSkill: false
        })),
        ...(selectedSubClass?.skills || []).map((skill) => ({
            ...skill,
            isSubClassSkill: true
        }))
    ];

    const filteredSkills = allSkills
        .filter((skill) => {
            const matchName = skill.name
                .toLowerCase()
                .includes(searchQuery.toLowerCase());

            const matchLevel =
                selectedLevel === null ||
                skill.level <= selectedLevel;

            return matchName && matchLevel;
        })
        .sort((a, b) => a.level - b.level);

    if (loading) {
        return (
            <div className="container-fluid pb-5">
                <div className="d-flex justify-content-center mt-4">
                    <div className="data-page">
                        <div className="text-center p-4">
                            Caricamento classe...
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container-fluid pb-5">
                <div className="d-flex justify-content-center mt-4">
                    <div className="data-page">
                        <div className="alert alert-danger">
                            {error}
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!classData) {
        return null;
    }


    return (
        <div className="container-fluid pb-5">
            <div className="d-flex justify-content-center mt-4">
                <div className="data-page">
                    <button
                        type="button"
                        className="btn btn-outline-success border-3 fw-bold mb-2"
                        onClick={() => navigate("/dati-di-gioco/classi")}
                    >
                        ← Torna indietro
                    </button>
                    <PageHeader
                        name={classData.name}
                        searchValue={searchValue}
                        setSearchValue={setSearchValue}
                        selectedLevel={selectedLevel}
                        setSelectedLevel={setSelectedLevel}
                        levels={levels}
                        showDetail={showDetail}
                        slug={slug}
                        showFeatureButton={showFeatureButton}
                        setShowImage={setShowImage}
                        onSearch={() => setSearchQuery(searchValue)}
                    />
                    <div className=" row justify-content-between ">

                        <div className={showDetail
                            ? "col-12 col-lg-5 data-page-sidebar mt-4 border-right d-none d-lg-block"
                            : "col-12 col-lg-5 data-page-sidebar mt-4 border-right"}>

                            <SubClassHeader
                                selectedSubClass={selectedSubClass}
                                setSelectedSubClass={setSelectedSubClass}
                                subClasses={classData.subClasses}
                                navigateTo={`/classe/${slug}/sotto-classe/nuova`}
                                navigateToCreateSkill={
                                    selectedSubClass
                                        ? `/classe/${slug}/sotto-classe/${selectedSubClass.id}/skill/nuova`
                                        : null
                                }
                                navigateToChange={selectedSubClass
                                    ? `/classe/${slug}/sotto-classe/${selectedSubClass.id}/modifica`
                                    : null}
                            />
                            {
                                selectedSubClass ? (
                                    <PageSectionLeft
                                        name={"Abilità"}
                                        navigateTo={`/classe/${slug}/sotto-classe/${selectedSubClass.id}/skill/nuova`}
                                        item={filteredSkills}
                                        selectedItem={selectedSkill}
                                        setSelectedItem={setSelectedSkill}
                                        setShowDetail={setShowDetail}
                                        updateSlugLink={"skill"}
                                        deleteItem={deleteSkill}
                                        slug={slug}
                                        request={true} />
                                ) : <PageSectionLeft
                                    name={"Abilità"}
                                    navigateTo={`/classe/${slug}/skill/nuova`}
                                    item={filteredSkills}
                                    selectedItem={selectedSkill}
                                    setSelectedItem={setSelectedSkill}
                                    setShowDetail={setShowDetail}
                                    updateSlugLink={"skill"}
                                    deleteItem={deleteSkill}
                                    slug={slug}
                                    request={true} />
                            }


                        </div>

                        <PageSectionRight
                            selectedItem={selectedSkill}
                            setSelectedItem={setSelectedSkill}
                            setShowDetail={setShowDetail}
                            emptyMessage={"Nessuna abilità selezionata"} />
                    </div>
                    {showImage && (
                        <div
                            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center p-3"
                            style={{
                                zIndex: 1050,
                                backgroundColor: "rgba(0, 0, 0, 0.5)"
                            }}
                            onClick={() => setShowImage(false)}
                        >
                            <div className="position-relative">

                                <div className="d-flex justify-content-end mb-2">
                                    <button
                                        type="button"
                                        className="btn btn-danger btn-sm"
                                        onClick={() => setShowImage(false)}
                                    >
                                        ✕
                                    </button>
                                </div>

                                <img
                                    src={`/img/tabella-${slug}.PNG`}
                                    alt={`Tabella ${classData.name}`}
                                    className="img-fluid"
                                    style={{
                                        maxHeight: "85vh",
                                        maxWidth: "95vw",
                                        objectFit: "contain"
                                    }}
                                    onClick={(event) => event.stopPropagation()}
                                />

                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}