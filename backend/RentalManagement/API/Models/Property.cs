namespace API.Models
{
    public class Property
    {
        public int Id { get; set; }

        public required string Name { get; set; }

        public required string Address { get; set; }

        public required decimal MonthlyRent { get; set; }

        public int? AgentId { get; set; }

        public Agent? Agent { get; set; }
    }
}
