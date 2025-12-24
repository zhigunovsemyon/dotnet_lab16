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
	alert('majotsdiv found!')
}

function reloadDepartments() {
	let departmentsDiv = $("#DepartmentsDiv");
	if (departmentsDiv.length === 0) {
		return;
	}
	alert('departmentsDiv found!')
}