import Une from "./Activite.jsx";
import  Donnee_des_activites from "../data/activites";

const activites = Donnee_des_activites();

function Programme () {
    return (
        <section id="programme">
            
            <h2>Programme</h2>
            <table>
                <tr><th>Créneau</th> <th>Jour1 : 18 mars</th> <th>Jour2: 19 mars</th> </tr>
                <tr><td>8h30</td> <td>Introduction à React</td> <td>Consevoir une interface accessible</td></tr>
                <tr><td>10h30</td> <td>Git et GitHub en équipe</td> <td>L'IA dans nos métiers</td></tr>
                <tr><td>14h00</td> <td>Cybersécurité:les bons réflexes</td><td>Entreprendre daans le numérique</td></tr>
            </table>
            <Une />  
        </section>
    );
}

export default Programme;