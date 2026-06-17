import { useState } from 'react'

const ListeRecettes = ({ recettes, onEnvoyer, onSupprimer }) => {
    const [recetteSelectionnee, setRecetteSelectionnee] = useState(null)
    const [sauce, setSauce] = useState('sauce1')

    const ouvrirPopup = (recette) => {
        setRecetteSelectionnee(recette)
        setSauce('sauce1')
    }

    const fermerPopup = () => {
        setRecetteSelectionnee(null)
    }

    const confirmerEnvoi = () => {
        onEnvoyer(recetteSelectionnee, sauce)
        fermerPopup()
    }

    if (!recettes || recettes.length === 0) {
        return (
            <section className="flex flex-col items-center justify-center">
                <h2 id="liste-recettes">Liste des recettes</h2>
                <p>Aucune recette ajoutée pour le moment.</p>
            </section>
        );
    }

    return (
        <section className="flex flex-col items-center justify-center w-3xl gap-8">
            <h2 id="liste-recettes">Liste des recettes</h2>
            {recettes.map((recette) => (
                <div key={recette.id} className="flex flex-row justify-between items-center border border-gray-300 rounded-md p-4 w-full">
                    <div className="flex flex-col gap-2">
                        <h3>{recette.nom}</h3>
                        <p>{recette.ingredients}</p>
                    </div>
                    <div className="flex flex-col gap-4">
                        <button onClick={() => ouvrirPopup(recette)} className="bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded-md">
                            Envoyer la recette
                        </button>
                        <button onClick={() => onSupprimer(recette.id)} className="bg-red-500 hover:bg-red-700 text-white py-2 px-4 rounded-md">
                            Supprimer la recette
                        </button>
                    </div>
                </div>
            ))}

            {recetteSelectionnee && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/50">
                    <div className="flex flex-col gap-4 bg-gray-800 rounded-md p-6 w-96">
                        <h3>Envoyer "{recetteSelectionnee.nom}" en cuisine</h3>
                        <select
                            value={sauce}
                            onChange={(e) => setSauce(e.target.value)}
                            className="border border-gray-300 rounded-md py-2 px-4"
                        >
                            <option value="sauce 1">Sauce 1</option>
                            <option value="sauce 2">Sauce 2</option>
                            <option value="sauce 3">Sauce 3</option>
                            <option value="Pas de sauce">Pas de sauce</option>
                        </select>
                        <div className="flex justify-end gap-4">
                            <button onClick={fermerPopup} className="bg-gray-300 hover:bg-gray-400 py-2 px-4 rounded-md">
                                Annuler
                            </button>
                            <button onClick={confirmerEnvoi} className="bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded-md">
                                Envoyer
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default ListeRecettes;
