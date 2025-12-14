import {
	splitColor,
	cleanObject,
	renderAnimals,
	showLoading,
	hideLoading,
} from "./helper.js";

export async function fetchAnimal(keyword) {
	try {
		showLoading();
		const url = `https://api.api-ninjas.com/v1/animals?name=${keyword}`;
		const response = await fetch(url, {
			headers: {
				"X-Api-Key": process.env.API_KEY,
			},
		});

		if (!response.ok) {
			throw new Error("Failed to fetch data");
		}

		const data = await response.json();
		console.log("🚀 ~ fetchAnimal ~ data:", data);

		/* 
     Mental model: 
     API Response -> Validate data -> Sort field that we need -> Create new object -> Render 
    */

		if (data.length === 0) {
			result.textContent = "No animal found";
			return;
		}

		const animals = data
			.filter((animal) => {
				if (animal.taxonomy.scientific_name) {
					return animal;
				}
				return;
			})
			.map((animal) => {
				const {
					name,
					locations,
					characteristics = {},
					taxonomy,
				} = animal;

				const scientificName = taxonomy?.scientific_name || "-";
				const locationText = locations.join(", ") || "-";

				const { diet, color, type, weight, lifespan, length } =
					characteristics;
				return cleanObject({
					name,
					scientificName,
					locationText,
					diet,
					colors: splitColor(color),
					type,
					weight,
					lifespan,
					length,
				});
			});

		hideLoading();
		renderAnimals(animals);
		console.log("🚀 ~ fetchAnimal ~ animals:", animals);
	} catch (error) {
		console.error("Error: ", error.message);
	}
}

export async function fetchDefault() {
	const initialAnimal = "deer";
	await fetchAnimal(initialAnimal);
}
