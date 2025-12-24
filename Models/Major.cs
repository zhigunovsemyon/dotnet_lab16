namespace dotnet_lab16.Models;

public class Major
{
	/// <summary> Название специальности </summary>
	public string name { get; set; } = "";

	/// <summary> ИД специальности </summary>
	public Int16 majorid { get; set; } = -1;

	/// <summary> ИД привязанной кафедры</summary>
	public Int16 departmentid { get; set; } = -1;

	/// <summary> Изображение </summary>
	public byte[]? picture { get; set; } = null;

	//todo:
	public virtual Department Department { get; set; }
}
