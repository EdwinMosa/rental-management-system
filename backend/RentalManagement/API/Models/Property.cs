namespace API.Models
{
    public class Property
    {
        public int Id { get; set; }

        public string Name { get; set; }

        public string Address { get; set; }

        public decimal MonthlyRent { get; set; }

        public int AgentId { get; set; }

        public Agent Agent { get; set; }
    }
}
