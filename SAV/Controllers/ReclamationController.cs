using System.Collections.Generic;
using System.Security.Claims;
using System.Threading.Tasks;
using Application.DTOs.Article;
using Application.DTOs.Reclamation;
using Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace SAV.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class ReclamationController : ControllerBase
    {
        private readonly IReclamationService _service;

        public ReclamationController(IReclamationService service)
        {
            _service = service;
        }

        // =========================
        // ADMIN : Toutes les réclamations
        // =========================
        [Authorize(Roles = "Admin")]
        [HttpGet]
        public async Task<IEnumerable<ReclamationDto>> Get()
        {
            return await _service.GetAllReclamationsAsync();
        }

        // =========================
        // CLIENT + ADMIN : Réclamation par ID
        // =========================
        [Authorize(Roles = "Client,Admin")]
        [HttpGet("{id}")]
        public async Task<ActionResult<ReclamationDto>> Get(int id)
        {
            var reclamation = await _service.GetReclamationByIdAsync(id);

            if (reclamation == null)
                return NotFound();

            return Ok(reclamation);
        }

        // =========================
        // CLIENT : Mes réclamations
        // =========================
        [Authorize(Roles = "Client")]
        [HttpGet("my-reclamations")]
        public async Task<IActionResult> GetMyReclamations()
        {
            var userId = User.FindFirst("uid")?.Value;

            if (string.IsNullOrEmpty(userId))
                return Unauthorized();

            var result = await _service.GetReclamationsByUserIdAsync(userId);

            return Ok(result);
        }

        // =========================
        // CLIENT : Ajouter réclamation
        // =========================
        [Authorize(Roles = "Client")]
        [HttpPost]
        public async Task<IActionResult> Post(CreateReclamationDto reclamationDto)
        {
            var userId = User.FindFirst("uid")?.Value;

            if (string.IsNullOrEmpty(userId))
                return Unauthorized();

            Console.WriteLine(userId);

            var reclamation = await _service.AddReclamationAsync(
                reclamationDto,
                userId
            );

            return Ok(reclamation);
        }

        // =========================
        // ADMIN : Modifier statut
        // =========================
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}/statut")]
        public async Task<IActionResult> PutStatut(
            int id,
            UpdateStatutReclamationDto dto)
        {
            await _service.UpdateStatutAsync(id, dto);

            return NoContent();
        }

        // =========================
        // ADMIN : Supprimer
        // =========================
        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _service.DeleteReclamationAsync(id);

            return NoContent();
        }
    }
}