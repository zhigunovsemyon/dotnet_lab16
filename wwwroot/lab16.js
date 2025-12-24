var apiBaseUrl = "http://localhost:5276/api/";
var departmentsUrl = apiBaseUrl + "departments/";
var majorsUrl = apiBaseUrl + "majors/";

$(function () {
	reloadDepartments();
	reloadMajors();

	loadDepartmentInfo();
	loadMajorInfo();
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
		success: function (data) {
			let itemCount = data.length;
			majorsDiv.html("");
			let html = ("<table>");
			html += "<th>Название специальности</th>";
			html += "<th>Изображение</th>";
			html += "<th>Кафедра</th>";
			for (let i = 0; i < itemCount; ++i) {
				let item = data[i];
				html += "<tr><td>" + item.name
					+ "</td><td>" + (item.picture ?? "")
					+ "</td><td>" + item.departmentid
					+ "</td>";
				html += "<td><a href='edit.html?id= " + item.majorid + "'> Редактировать</a>&nbsp";
				html += "<td><a href='#' class='delete_major' data-id='" + item.majorid
					+ "'> Удалить</a></td></tr>";
			}
			html += "</table>";
			majorsDiv.html(html);
		}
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
		success: function (data) {
			let itemCount = data.length;
			departmentsDiv.html("");
			let html = ("<table>");
			html += "<th>Название кафедры</th>";
			html += "<th>Название факультета</th>";
			for (let i = 0; i < itemCount; ++i) {
				let item = data[i];
				html += "<tr><td>" + item.name
					+ "</td><td>" + (item.facultyname ?? "")
					+ "</td>";
				html += "<td><a href='edit.html?id= " + item.departmentid + "'> Редактировать</a>&nbsp";
				html += "<td><a href='#' class='delete_major' data-id='" + item.departmentid
					+ "'> Удалить</a></td></tr>";
			}

			html += "</table>";
			departmentsDiv.html(html);
		}
	})
}


function loadDepartmentInfo() {
	let departmentInfo = $("#DepartmentInfo");
	if (departmentInfo.length === 0) {
		return;
	}
	alert('suck ass');
}
function loadMajorInfo() {
	let majorInfo = $("#MajorInfo");
	if (majorInfo.length === 0) {
		return;
	}
	alert('suck ass');
}