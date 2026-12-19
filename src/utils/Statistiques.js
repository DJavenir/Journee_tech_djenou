
export function Nombre_activites(liste) {

    return liste.length;
}


export function Total_Places(liste) {

    const total_places = liste.reduce((total,{Places}) => total + Places, 0); 

    return total_places;
}

export function Restantes_Places(liste) {

    const total_places = liste.reduce((total_p,{Places}) => total_p + Places, 0); 
    const inscrits = liste.reduce((total_i,{Inscrits}) => total_i + Inscrits, 0);
    const reste = total_places - inscrits;
    return reste;
}

export function Activite_Complete(liste) {

    const activite_complete = liste.filter(({realise}) => realise === "oui" );

    return activite_complete.length;
}

export function TAux_remplissage(liste) {
    const nbr_comp = Activite_Complete(liste);
    const nbre_total = Nombre_activites(liste);
    const taux = Number((( nbr_comp/nbre_total) * 100).toFixed(2));
    return taux ;
}

export function Activite_a_Une(liste) {

    let max = 0;
    liste.forEach(activite => {
        if (activite.Inscrits > max) {
            max = activite.Inscrits;
        }
    });

    
    const u = liste.filter(({Inscrits}) => Inscrits = max );
    const une = u[0];

    une.forEach(c =>{

        if (c.Inscrits === c.Places) {
            let places = "Complet";
        }
        else {
            places = "Places disponibles";
        }
    });
    
    const resultats = [une, places]
    
    return resultats;
}



