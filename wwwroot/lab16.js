var apiBaseUrl = "http://localhost:5276/api/";
var departmentsUrl = apiBaseUrl + "departments/";
var majorsUrl = apiBaseUrl + "majors/";

$(function () {
	reloadDepartments();
	reloadMajors();


});

function reloadMajors() {
	let majorsDiv = $("#MajorsDiv");
	if (majorsDiv.length === 0) {
		return;
	}


	$.ajax({
		url: majorsUrl,
		dataType: "json",
		data: null,
		type: "GET",
		success: fillMajorsDiv
	})
}

function reloadDepartments() {
	let departmentsDiv = $("#DepartmentsDiv");
	if (departmentsDiv.length === 0) {
		return;
	}

	$.ajax({
		url: departmentsUrl,
		dataType: "json",
		data: null,
		type: "GET",
		success: fillDepartmentsDiv
	})
}

function fillDepartmentsDiv(data) {
			alert('suck ass')
}

function fillMajorsDiv(data) {
			alert('suck ass')

}