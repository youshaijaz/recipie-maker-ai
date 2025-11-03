import { useState } from 'react'
import { generateRecipe } from '../services/recipeService'

export default function RecipeMixer({ onRecipeGenerate, onLoading }) {
  const [ingredients, setIngredients] = useState('')
  const [cuisine, setCuisine] = useState('Any')
  const [servings, setServings] = useState(4)

  const cuisines = [
    'Any', 'Italian', 'Mexican', 'Chinese', 'Indian', 'Thai', 
    'American', 'French', 'Japanese', 'Mediterranean', 'Korean'
  ]

  const handleGenerate = async () => {
    if (!ingredients.trim()) {
      alert('Please add some ingredients!')
      return
    }

    onLoading(true)
    try {
      const recipe = await generateRecipe({
        ingredients: ingredients.split(',').map(i => i.trim()),
        cuisine,
        servings
      })
      onRecipeGenerate(recipe)
    } catch (error) {
      alert('Oops! Something went wrong. Check your OpenAI key!')
      console.error(error)
    } finally {
      onLoading(false)
    }
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl animate-slideUp mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">🥘 Mix Your Recipe</h2>
      
      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Ingredients (comma separated)
          </label>
          <input
            type="text"
            placeholder="chicken, rice, soy sauce, broccoli"
            className="input-field"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Cuisine
          </label>
          <select
            className="input-field"
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
          >
            {cuisines.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Servings
          </label>
          <select
            className="input-field"
            value={servings}
            onChange={(e) => setServings(Number(e.target.value))}
          >
            {[1,2,3,4,6,8].map(n => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={handleGenerate}
        disabled={!ingredients.trim()}
        className="btn-primary w-full mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        ✨ Generate AI Recipe
      </button>
    </div>
  )
}