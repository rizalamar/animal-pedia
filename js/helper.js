const loading = document.getElementById("loading");

export function splitColor(colorString) {
	if (!colorString) return "-";

	return colorString.split(/(?=[A-Z])/).join(", ");
}

export function showLoading() {
	loading.classList.remove("hidden");
}

export function hideLoading() {
	loading.classList.add("hidden");
}

export function cleanObject(obj) {
	return Object.fromEntries(
		Object.entries(obj).filter(
			([_, value]) => value && value !== "" && value !== undefined
		)
	);
}

export function renderAnimals(animals) {
	const result = document.getElementById("result");
	result.innerHTML = "";

	animals.forEach((animal) => {
		result.innerHTML += `
    <div class="bg-white shadow-md rounded-xl p-5 border border-emerald-100 hover:border-emerald-400 hover:shadow-lg hover:-translate-y-1 transition transform duration-200"> 
      <h1 class="text-xl font-bold text-emerald-700 mb-1">${animal.name}</h1>
      <p class="italic text-gray-500 mb-2">${animal.scientificName}</p>
      <div class="space-y-2 text-green-900">
        <p><span class='font-semibold text-emerald-600'>Location: </span>${
			animal.locationText || "-"
		}</p>
        <p><span class='font-semibold text-emerald-600'>Type: </span>${
			animal.type || "-"
		}</p>
        <p><span class='font-semibold text-emerald-600'>Diet: </span>${
			animal.diet || "-"
		}</p>
        <p><span class='font-semibold text-emerald-600'>Color: </span>${
			animal.colors || "-"
		}</p>
        <p><span class='font-semibold text-emerald-600'>Weight: </span>${
			animal.weight || "-"
		}</p>
        <p><span class='font-semibold text-emerald-600'>Life span: </span>${
			animal.lifespan || "-"
		}</p>
        <p><span class='font-semibold text-emerald-600'>Length: </span>${
			animal.length || "-"
		}</p>
      </div>
    </div>
    `;
	});
}
