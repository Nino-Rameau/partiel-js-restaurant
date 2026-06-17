const Header = () => {
    return (
        <header className="flex flex-row justify-end bg-gray-800 text-white p-4 mb-12">
            <nav className="flex flex-row gap-8">
                <a href="#accueil" className="hover:underline">Accueil</a>
                <a href="#liste-recettes" className="hover:underline">Liste des recettes</a>
                <a href="#ajouter-recette" className="hover:underline">Ajouter une recette</a>
                <a href="#commande-cuisine" className="hover:underline">Commandes en cuisine</a>
            </nav>
        </header>
    )
}

export default Header