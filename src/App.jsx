import { useState } from 'react'
import RecipeMixer from './components/RecipeMixer'
import RecipeCard from './components/RecipeCard'

function App() {
  const [generatedRecipe, setGeneratedRecipe] = useState(null)
  const [loading, setLoading] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-100">
      <header className="bg-white/80 backdrop-blur-sm border-b border-orange-100 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            🍳 AI Recipe Mixer
          </h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <RecipeMixer 
          onRecipeGenerate={(recipe) => {
            setGeneratedRecipe(recipe)
            setLoading(false)
          }}
          onLoading={(loading) => setLoading(loading)}
        />
        
        {generatedRecipe && !loading && (
          <RecipeCard recipe={generatedRecipe} />
        )}
      </main>
    </div>
  )
}

export default App