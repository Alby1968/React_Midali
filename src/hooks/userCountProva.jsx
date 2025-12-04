//  Nella creazione di un hook personalizzato solitamente si mette use come prefisso al nome della funzione, ma non è obbligatorio.
//  per aggiornare il conteggio degli utenti ogni secondo con un numero casuale tra 1 e 100, il codice corretto è il seguente:

import { useEffect } from "react";

function UserCountProva() {
  useEffect(() => {
    const intervalID = setInterval(() => {
        const randomNumber = Math.floor(Math.random() * 100) + 1;
        console.log("Updating user count to:", randomNumber);
    },1000);

    return () => {    /* funzione di pulizia per evitare memory leak quando esco dal componente */
        clearInterval(intervalID)
    };
  }, []);       /* parte vuota delle dipendenze per eseguire l'effetto solo una volta al montaggio */
}
export default UserCountProva;