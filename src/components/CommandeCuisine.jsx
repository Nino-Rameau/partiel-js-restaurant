import { useState, useEffect } from 'react'

const formatDuree = (heureEnvoiCommande, maintenant) => {
    const diffSecondes = Math.max(0, Math.floor((maintenant - new Date(heureEnvoiCommande)) / 1000))
    const minutes = Math.floor(diffSecondes / 60)
    const secondes = diffSecondes % 60
    return `${String(minutes).padStart(2, '0')}m${String(secondes).padStart(2, '0')}s`
}

const CommandeCuisine = ({ commandes, onValider }) => {
    const [maintenant, setMaintenant] = useState(new Date())

    useEffect(() => {
        const intervalId = setInterval(() => setMaintenant(new Date()), 1000)
        return () => clearInterval(intervalId)
    }, [])

    const commandesTriees = [...(commandes || [])].sort(
        (a, b) => new Date(a.heureEnvoi) - new Date(b.heureEnvoi)
    )

    return (
        <section className="flex flex-col items-center justify-center w-3xl gap-8">
            <h2 id="commande-cuisine">Commandes en cuisine</h2>

            {commandesTriees.length === 0 ? (
                <p>Aucune commande en cours.</p>
            ) : (
                commandesTriees.map((commande) => (
                    <div key={commande.id} className="flex flex-row justify-between items-center border border-gray-300 rounded-md p-4 w-full">
                        <div className="flex flex-col gap-2">
                            <h3>{commande.recette.nom}</h3>
                            <p>{commande.recette.ingredients}</p>
                            <p>Sauce : {commande.sauce}</p>
                            <p>Envoyée à {new Date(commande.heureEnvoi).toLocaleTimeString('fr-FR')}</p>
                        </div>
                        <div className="flex flex-col items-end gap-8">
                            <p> {formatDuree(commande.heureEnvoi, maintenant)}</p>
                            <button
                                onClick={() => onValider(commande.id)}
                                className="bg-green-500 hover:bg-green-700 text-white py-2 px-4 rounded-md"
                            >
                                Valider la commande
                            </button>
                        </div>
                    </div>
                ))
            )}
        </section>
    )
}

export default CommandeCuisine;
