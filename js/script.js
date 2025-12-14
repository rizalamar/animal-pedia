import { fetchAnimal, fetchDefault } from "./api.js";

const input = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchButton");

searchBtn.addEventListener("click", () => {
	const keyword = input.value.trim();

	if (!keyword) {
		alert("Field must be filled!");
		return;
	}

	fetchAnimal(keyword);
});

window.addEventListener("DOMContentLoaded", () => {
	fetchDefault();
});
