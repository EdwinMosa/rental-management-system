using API.Data;
using API.Models;
using Microsoft.AspNetCore.Mvc;

namespace API.Controllers
{
    [ApiController]
    [Route("api/properties")]
    public class PropertyController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PropertyController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult Get()
        {
            return Ok(_context.Properties.ToList());
        }

        [HttpPost]
        public IActionResult Create(Property property)
        {
            _context.Properties.Add(property);
            _context.SaveChanges();

            return Ok(property);
        }
    }
}
