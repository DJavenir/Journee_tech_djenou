import logo from '../assets/vite.svg';
function Infos () {
    return (
        <section id="infos">
            <h2>Infos pratiques</h2>
            <p>Campus ISTILE, Amphi A</p>
            <img src={logo} alt="Logo ISTILE Campus"/>
            <label>Une question ?</label>
            <input type="text" />
        </section>
    ); 
}

export default Infos;