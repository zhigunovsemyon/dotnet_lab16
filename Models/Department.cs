namespace dotnet_lab16.Models;

public class Department
{
	/// <summary> ИД в БД </summary>
	public Int16 departmentid { get; set; } = -1;

	/// <summary> Название кафедры </summary>
	public string name { get; set; } = "";

	/// <summary> Название факультета (может отсутствовать) </summary>
	public string? facultyname { get; set; } = null;

	public virtual ICollection<Major> Majors { get; set; } = new HashSet<Major>();

}
