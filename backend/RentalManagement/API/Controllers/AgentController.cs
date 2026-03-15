using API.Data;
using API.Models;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{
    [ApiController]
    [Route("api/agents")]
    public class AgentController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AgentController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult Get()
        {
            return Ok(_context.Agents.ToList());
        }

        [HttpPost]
        public IActionResult Create(Agent agent)
        {
            _context.Agents.Add(agent);
            _context.SaveChanges();

            return Ok(agent);
        }
    }
}
