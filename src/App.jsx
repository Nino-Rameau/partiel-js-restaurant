import { useState } from 'react'
import './App.css'
import AjouterRecette from './components/AjouterRecette'
import ListeRecettes from './components/ListeRecettes'
import CommandeCuisine from './components/CommandeCuisine'

function App() {
  const [recettes, setRecettes] = useState([])
  const [commandes, setCommandes] = useState([])

  const ajouterRecette = (recette) => {
    setRecettes((AncienneRecettes) => [...AncienneRecettes, { ...recette, id: crypto.randomUUID() }])
  }
  
  const supprimerRecette = (id) => {
    setRecettes((AncienneRecettes) => AncienneRecettes.filter((recette) => recette.id !== id))
    setCommandes((AnciennesCommandes) => AnciennesCommandes.filter((commande) => commande.recette.id !== id))
  }

  const envoyerEnCuisine = async (recette, sauce) => {
    let heureEnvoi = new Date()

    try {
      const reponse = await fetch('https://www.timeapi.io/api/time/current/zone?timeZone=Europe/Paris')
      const donnees = await reponse.json()
      heureEnvoi = new Date(donnees.dateTime)
    } catch (error) {
      console.error("Impossible de récupérer l'heure depuis l'API, utilisation de l'heure locale.", error)
    }

    const commande = { id: crypto.randomUUID(), recette, sauce, heureEnvoi }
    
    setCommandes((AnciennesCommandes) => [...AnciennesCommandes, commande])
  }

  const validerCommande = (id) => {
    setCommandes((AnciennesCommandes) => AnciennesCommandes.filter((commande) => commande.id !== id))
  }

  return (
    <main className="flex flex-col items-center justify-center gap-16 p-4">
      <h1 className="text-center" id="accueil">Restaurant</h1>
      <AjouterRecette onAjouter={ajouterRecette} />
      <ListeRecettes recettes={recettes} onEnvoyer={envoyerEnCuisine} onSupprimer={supprimerRecette} />
      <CommandeCuisine commandes={commandes} onValider={validerCommande} />
    </main>
  )
}

export default App
