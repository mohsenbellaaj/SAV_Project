using System.Collections.Generic;
using System.Threading.Tasks;
using Application.DTOs.Article;
using Application.Interfaces.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace SAV.Controllers
{
    [Authorize] 
    [Route("api/[controller]")]
    [ApiController]
    public class ArticleController : ControllerBase
    {
        private readonly IArticleService _service;

        public ArticleController(IArticleService service)
        {
            _service = service;
        }

        
   
        [HttpGet]
        [Authorize(Roles = "Client,Admin")]
        public async Task<IEnumerable<ArticleDto>> Get()
        {
            return await _service.GetAllArticlesAsync();
        }

       
        [HttpGet("{id}")]
        [Authorize(Roles = "Client,Admin")]
        public async Task<ActionResult<ArticleDto>> Get(int id)
        {
            var article = await _service.GetArticleByIdAsync(id);
            if (article == null)
                return NotFound();

            return Ok(article);
        }

     
        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Post([FromForm] CreateArticleDto articleDto)
        {
            var article = await _service.AddArticleAsync(articleDto);
            return Ok(article);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Put(int id, [FromForm] UpdateArticleDto articleDto)
        {
            articleDto.Id = id;
            await _service.UpdateArticleAsync(articleDto);
            return NoContent();
        }

       
        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            await _service.DeleteArticleAsync(id);
            return NoContent();
        }
    }
}