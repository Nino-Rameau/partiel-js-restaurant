import { useState } from 'react'

const AjouterRecette = ({ onAjouter }) => {
    const [nom, setNom] = useState('')
    const [ingredients, setIngredients] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!nom.trim() || !ingredients.trim()) return

        onAjouter({ nom: nom.trim(), ingredients: ingredients.trim() })

        setNom('')
        setIngredients('')
    }

    return (
        <section className="flex flex-col items-center justify-center">
            <h2 id="ajouter-recette">Ajouter une recette</h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 border border-gray-300 rounded-md p-4 w-3xl">
                <div className="flex flex-col gap-2">
                    <label htmlFor="nom">Nom de la recette :</label>
                    <input
                        type="text"
                        id="nom"
                        name="nom"
                        required
                        value={nom}
                        onChange={(e) => setNom(e.target.value)}
                        className="border border-gray-300 rounded-md py-2 px-4"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="ingredients">Ingrédients :</label>
                    <textarea
                        id="ingredients"
                        name="ingredients"
                        required
                        value={ingredients}
                        onChange={(e) => setIngredients(e.target.value)}
                        className="border border-gray-300 rounded-md py-2 px-4"
                    ></textarea>
                </div>

                <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md">
                    Ajouter
                </button>
            </form>
        </section>
    )
}

export default AjouterRecette
