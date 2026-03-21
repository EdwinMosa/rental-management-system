namespace API.Models
{
    public class Agent
    {
        public int Id { get; set; }

        public required string Name { get; set; }

        public required string Email { get; set; }

        public string? Phone { get; set; }

        public required decimal FeePercentage { get; set; }
    }
}
