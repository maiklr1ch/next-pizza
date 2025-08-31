import { useEffect, useState } from "react";
import { Api } from "../services/api-client";
import { Ingredient } from "@prisma/client";

export const useIngredients = () => {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchIngredients() {
      try {
        setLoading(true)
        const data = await Api.ingredients.getAll()
        setIngredients(data)
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false)
      }
    }

    fetchIngredients()
  }, [])

  return { ingredients, loading }
}