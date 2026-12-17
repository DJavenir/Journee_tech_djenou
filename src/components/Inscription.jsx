import Infos from "./Infos";
function Inscription () {
    return (
        <section id="inscription">
            <h2>Inscription</h2>
            <label>Nom complet</label>
            <input type="text" />

            <label>Adress email</label>
            <input type="email" />
            <select>Activité
                <option>Introduction à React</option>
                <option>Git et GitHub en équipe</option>
                <option>Cybersécurité:les bons réflexes</option>
                <option>Consevoir une interface accessible</option>
                <option>L'IA dans nos métiers</option>
                <option>Entreprendre daans le numérique</option>
            </select>
            <button type="submit"> S'inscrire</button>

          <Infos />  
        </section>
    );
}

export default Inscription;