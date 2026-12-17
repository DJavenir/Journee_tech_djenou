import  {
     
    Nombre_activites,
    Total_Places,
    Restantes_Places, 
    Activite_Complete,
    TAux_remplissage,
} from "../utils/Statistiques";
import  Donnee_des_activites from "../data/activites";

const activites = Donnee_des_activites();
const nb_activite = Nombre_activites(activites); 
const Place = Total_Places(activites);
const constPlace_R = Restantes_Places(activites);
const comp = Activite_Complete(activites);
const taux = TAux_remplissage(activites);


function Chiffre () {
    return (
        <section id="chiffre_cle">
            
            <h2>Chiffre clé</h2>

            <p>{nb_activite} activités</p>
            <p>{Place} Places</p>
            <p>{constPlace_R} Places restante(s)</p>
            <p>{comp} activités complète(s)</p>
            <p>{taux} % de remplissage</p>
        </section>
    );
}

export default Chiffre;