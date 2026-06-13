using System.Collections.Generic;
using System.Threading.Tasks;
using Application.DTOs.Article;
using Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace SAV.Controllers
{
    [Authorize(Roles = "Admin")] // 👈 uniquement Admin (logique SAV)
    [Route("api/[controller]")]
    [ApiController]
    public class CategorieController : ControllerBase
    {
        private readonly ICategorieService _service;

        public CategorieController(ICategorieService service)
        {
            _service = service;
        }

     
        [HttpGet]
        public async Task<IEnumerable<CategorieDto>> Get()
        {
            return await _service.GetAllCategoriesAsync();
        }

   
        [HttpGet("{id}")]
        public async Task<ActionResult<CategorieDto>> Get(int id)
        {
            var categorie = await _service.GetCategorieByIdAsync(id);
            if (categorie == null)
                return NotFound();

            return Ok(categorie);
        }

  
        [HttpPost]
        public async Task<IActionResult> Post(CreateCategorieDto categorieDto)
        {
            var categorie = await _service.AddCategorieAsync(categorieDto);
            return Ok(categorie);
        }

       
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(int id, CategorieDto categorieDto)
        {
            categorieDto.Id = id; 
            await _service.UpdateCategorieAsync(categorieDto);

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _service.DeleteCategorieAsync(id);
            return NoContent();
        }
    }
}