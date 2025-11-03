import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true
})

export async function generateRecipe(params) {
  const prompt = `
Create a delicious ${params.cuisine} recipe using these ingredients: ${params.ingredients.join(', ')}.
Format as JSON with:
{
  "title": "Catchy recipe name",
  "ingredients": ["scaled ingredient list"],
  "instructions": ["Step 1", "Step 2", ...],
  "time": "30 min",
  "difficulty": "Easy/Medium/Hard",
  "servings": ${params.servings}
}

Make it practical, tasty, and scale for ${params.servings} servings!
  `

  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" }
  })

  return JSON.parse(completion.choices[0].message.content || '{}')
}