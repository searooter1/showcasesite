import {createContext, useState} from "react";

export const CategoryContext = createContext(null);

export function CategoryProvider({ children }) {
    const [categories, setCategories] = useState([
        'Show all',
        'Less than $9',
        'Less than $20',
        'Less than $40'
    ]);

    const value = {
        categories,
        setCategories
    };

    return (
        <CategoryContext.Provider value={value}>
            {children}
        </CategoryContext.Provider>
    )

}