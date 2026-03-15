using API.Models;
using Microsoft.EntityFrameworkCore;

namespace API.Data
{
    

    public class AppDbContext : DbContext
    {
        public DbSet<Property> Properties { get; set; }

        public DbSet<Agent> Agents { get; set; }

        public DbSet<Expense> Expenses { get; set; }

        public DbSet<User> Users { get; set; }

        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }
    }
}
