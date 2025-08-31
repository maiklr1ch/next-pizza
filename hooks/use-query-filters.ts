import qs from "qs";
import { useEffect, useRef } from "react";
import { type Filters } from ".";
import { useRouter } from "next/navigation";


export const useQueryFilters = (filters: Filters) => {
  const isMounted = useRef(false)
  const router = useRouter();

  useEffect(() => {
    if (isMounted.current) {
      const params = {
        types: Array.from(filters.pizzaTypes),
        sizes: Array.from(filters.pizzaSizes),
        ingredients: Array.from(filters.selectedIngredients),
        ...(filters.priceFrom !== undefined && filters.priceTo !== undefined
          ? { priceFrom: filters.priceFrom, priceTo: filters.priceTo }
          : {}),
      };

      const query = qs.stringify(params, { arrayFormat: "comma" });

      router.push(`?${query}`, {
        scroll: false,
      });
    }

    isMounted.current = true
  }, [filters.pizzaSizes, filters.pizzaTypes, filters.priceFrom, filters.priceTo, filters.selectedIngredients]);
}