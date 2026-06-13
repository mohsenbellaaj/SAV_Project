using System.Collections.Generic;
using System.Threading.Tasks;
using Application.DTOs.Article;
using Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace SAV.Controllers
{
    [Authorize(Roles = "Admin")] 
    [Route("api/[controller]")]
    [ApiController]
    public class FactureController : ControllerBase
    {
        private readonly IFactureService _service;

        public FactureController(IFactureService service)
        {
            _service = service;
        }

        
        [HttpGet]
        public async Task<IEnumerable<FactureDto>> Get()
        {
            return await _service.GetAllFacturesAsync();
        }

       
        [HttpGet("{id}")]
        public async Task<ActionResult<FactureDto>> Get(int id)
        {
            var facture = await _service.GetFactureByIdAsync(id);

            if (facture == null)
                return NotFound();

            return Ok(facture);
        }

     
        [HttpGet("intervention/{interventionId}")]
        public async Task<ActionResult<FactureDto>> GetByIntervention(int interventionId)
        {
            var facture = await _service.GetFactureByInterventionIdAsync(interventionId);

            if (facture == null)
                return NotFound();

            return Ok(facture);
        }

     
        [HttpPost("generer/{interventionId}")]
        public async Task<IActionResult> Generer(int interventionId)
        {
            var facture = await _service.GenererFactureAsync(interventionId);

            return Ok(facture);
        }
    }
}