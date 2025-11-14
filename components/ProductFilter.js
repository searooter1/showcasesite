import {useContext, useState} from "react";
import {CategoryContext} from "@/components/CategoryContext";
import {useRouter} from "next/router";

export default function ProductFilter(){

    const {categories} = useContext(CategoryContext);
    const [selectedCategory, setSelectedCategory] = useState('');
    const router = useRouter();

    const handleFilter = () => {
        console.log(selectedCategory)
        if(selectedCategory){
            console.log(selectedCategory)
            router.push(`/categories/${encodeURIComponent(selectedCategory)}`);
        }
    }

    return(
        <div className={'post-filter'}>
            <h3>Filter posts by category</h3>
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                <option value={''}>
                    Select a category
                </option>
                {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                ))}
            </select>
            <button onClick={handleFilter}>Filter</button>
        </div>
    )
}