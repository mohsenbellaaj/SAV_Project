using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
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
    public class InterventionController : ControllerBase
    {
        private readonly IInterventionService _service;

        public InterventionController(IInterventionService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IEnumerable<InterventionDto>> Get()
        {
            return await _service.GetAllInterventionsAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<InterventionDto>> Get(int id)
        {
            var intervention = await _service.GetInterventionByIdAsync(id);
            if (intervention == null)
                return NotFound();
            return Ok(intervention);
        }

        [HttpPost]
        public async Task<IActionResult> Post(CreateInterventionDto interventionDto)
        {
            var intervention = await _service.AddInterventionAsync(interventionDto);
            return Ok(intervention);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Put(UpdateInterventionDto interventionDto)
        {
            await _service.UpdateInterventionAsync(interventionDto);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _service.DeleteInterventionAsync(id);
            return NoContent();
        }
    }
}