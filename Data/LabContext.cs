using dotnet_lab16.Models;
using Microsoft.EntityFrameworkCore;

namespace dotnet_lab16.Data;

public class LabContext : DbContext
{
	public LabContext(DbContextOptions<LabContext> options) 
		: base(options)
	{
	}

	public DbSet<Department> Departments { get; set; }
	
	public DbSet<Major> Majors { get; set; }

	protected LabContext()
	{
	}
}
