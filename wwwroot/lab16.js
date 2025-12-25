const apiBaseUrl = "http://localhost:5276/api/";
const departmentsUrl = apiBaseUrl + "departments/";
const majorsUrl = apiBaseUrl + "majors/";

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
				html += "<td><a href='#' class='delete_department' data-id='" + item.departmentid
					+ "'> Удалить</a></td></tr>";
			}

			html += "</table>";
			departmentsDiv.html(html);
		}
	})
}

$(document).on("click", "a.delete_major", function () {
	let id = $(this).attr("data-id");
	if (id === null) {
		return;
	}
	$.ajax({
		url: majorsUrl + id + "/",
		dataType: "json",
		data: null,
		type: "DELETE",
		success: function (data) {
			reloadMajors();
		}
	});
})

$(document).on("click", "a.delete_department", function () {
	let id = $(this).attr("data-id");
	if (id === null) {
		return;
	}
	$.ajax({
		url: departmentsUrl + id + "/",
		dataType: "json",
		data: null,
		type: "DELETE",
		success: function (data) {
			reloadDepartments();
		}
	});
})

function loadDepartmentInfo() {
	let departmentInfo = $("#DepartmentInfo");
	if (departmentInfo.length === 0) {
		return;
	}
	let url_string = window.location.href;
	let url = new URL(url_string);
	let id = url.searchParams.get("id");

	if (id === null) {
		departmentInfo.after("<button type='button' id='CreateDepartment'>Создать кафедру</button>")
	} else {
		$.ajax({
			url: departmentsUrl + id + "/",
			dataType: "json",
			data: null,
			type: "GET",
			success: function (data) {
				$("#name").val(data.name);
				$("#facultyname").val(data.facultyname);
			}
		})
		departmentInfo.after("<button type='button' id='ModifyDepartment'>Сохранить</button>")
	}
}
function loadMajorInfo() {
	let majorInfo = $("#MajorInfo");
	if (majorInfo.length === 0) {
		return;
	}
	let url_string = window.location.href;
	let url = new URL(url_string);
	let id = url.searchParams.get("id");


	if (id === null) {
		majorInfo.after("<button type='button' id='CreateMajor'>Создать специальность</button>")
	} else {
		$.ajax({
			url: majorsUrl + id + "/",
			dataType: "json",
			data: null,
			type: "GET",
			success: function (data) {
				$("#name").val(data.name);
				$("#departmentid").val(data.departmentid);
				$("#picture").val();
			}
		})
		majorInfo.after("<button type='button' id='ModifyMajor'>Сохранить</button>")
	}
}

$(document).on("click", "#CreateMajor", function () {
	const newData = {
		name: $("#name").val(),
		departmentid: $("#departmentid").val(),
		picture: null
	};
	$.ajax({
		url: majorsUrl,
		dataType: 'json',
		data:JSON.stringify(newData),
		contentType: "application/json",
		type: "POST",
		success: function (data) {
			window.location.href = "../majors/index.html"
		}
	})
})

$(document).on("click", "#ModifyMajor", function () {
	let url_string = window.location.href;
	let url = new URL(url_string);
	let id = url.searchParams.get("id");


	if (id === null) {
		return;
	}
	const newData = {
		majorid: id.trim(),
		name: $("#name").val(),
		departmentid: $("#departmentid").val(),
		picture: null
	};
	$.ajax({
		url: majorsUrl + id + '/',
		dataType: 'json',
		type: "PUT",
		data:JSON.stringify(newData),
		contentType: "application/json",
		success: function (data) {
			window.location.href = "../majors/index.html"
		}
	})
})

$(document).on("click", "#ModifyDepartment", function () {
	let url_string = window.location.href;
	let url = new URL(url_string);
	let id = url.searchParams.get("id");


	if (id === null) {
		return;
	}
	const newData = {
		departmentid: id.trim(),
		name: $("#name").val(),
		facultyname: $("#facultyname").val()
	}
	$.ajax({
		url: departmentsUrl + id + '/',
		dataType: 'json',
		data:JSON.stringify(newData),
		contentType: "application/json",
		type: "PUT",
		success: function (data) {
			window.location.href = "../departments/index.html"
		}
	})
})

$(document).on("click", "#CreateDepartment", function () {
	const newData = {
		name: $("#name").val(),
		facultyname: $("#facultyname").val()
	}
	$.ajax({
		url: departmentsUrl,
		dataType: 'json',
		type: "POST",
		data:JSON.stringify(newData),
		contentType: "application/json",
		success: function (data) {
			window.location.href = "../departments/index.html"
		}
	})
})
