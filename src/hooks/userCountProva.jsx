import { useEffect } from "react";

function UserCountProva() {

    useEffect(() => {

        const intervalID = setInterval(() => {

            const randomNumber = Math.floor(Math.random() * 100) + 1;

            console.log("Updating user count to:", randomNumber);

        }, 1000);

        // Funzione di pulizia
        return () => {
            clearInterval(intervalID);
        };

    }, []);
}

export default UserCountProva;