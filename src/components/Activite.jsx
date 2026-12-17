import  Activite_a_une from "../utils/Statistiques";
import  Donnee_des_activites from "../data/activites";

const activites = Donnee_des_activites();
const resuls = Activite_a_une(activites);


function Une () {
    return (
        <section id="inscription">
            <h2>Activité à la une</h2>
            <h4>{resuls[0].Titre} </h4>
            <p>{resuls[0].Type},jour {resuls[0].Jour} à  {resuls[0].Créneau}, Amphi A</p>
            <p> {resuls[0].Inscrits} sur {resuls[0].Places}</p>

            <h6> {resuls[1]} </h6>

        
        </section>
    );
}

export default Inscription;