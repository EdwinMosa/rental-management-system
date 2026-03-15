namespace API.Models
{
    public class Expense
    {
        public int Id { get; set; }

        public int PropertyId { get; set; }

        public int Month { get; set; }

        public int Year { get; set; }

        public decimal Water { get; set; }

        public decimal Electricity { get; set; }

        public decimal Sewer { get; set; }

        public decimal Other { get; set; }

        public decimal AgentFee { get; set; }
    }
}
