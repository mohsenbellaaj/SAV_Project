using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Application.DTOs.Article;
using Application.Interfaces.Repositories;
using Application.Interfaces.Services;
using Domaine.Entities;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;

namespace Application.Services
{
    public class ArticleService : IArticleService
    {
        private readonly IArticleRepository _repository;
        private readonly IWebHostEnvironment _env;

        public ArticleService(IArticleRepository repository, IWebHostEnvironment env)
        {
            _repository = repository;
            _env = env;
        }

        public async Task<string> SaveImage(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return null;

            // ✅ Chemin fiable peu importe comment l'app est lancée
            var folderPath = Path.Combine(_env.ContentRootPath, "wwwroot", "images");

            if (!Directory.Exists(folderPath))
                Directory.CreateDirectory(folderPath);

            var fileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
            var fullPath = Path.Combine(folderPath, fileName);

            using (var stream = new FileStream(fullPath, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            return "/images/" + fileName;
        }


        private ArticleDto MapToDTO(Article article)
        {
            return new ArticleDto
            {
                Id = article.Id,
                Nom = article.Nom,
                Reference = article.Reference,
                Marque = article.Marque,
                Description = article.Description,
                PhotoPath = article.PhotoPath,
                DateAchat = article.DateAchat,
                DureeGarantieMois = article.DureeGarantieMois,
                EstSousGarantie = article.EstSousGarantie(),
                CategorieId = article.CategorieId,
                CategorieLibelle = article.Categorie.Libelle
            };
        }

        public async Task<IEnumerable<ArticleDto>> GetAllArticlesAsync()
        {
            var articles = await _repository.GetAllAsync();
            var dtos = new List<ArticleDto>();

            foreach (var article in articles)
            {
                dtos.Add(MapToDTO(article));
            }

            return dtos;
        }

        public async Task<ArticleDto?> GetArticleByIdAsync(int id)
        {
            var article = await _repository.GetByIdAsync(id);

            if (article == null)
                return null;

            return MapToDTO(article);
        }

        

        public async Task<ArticleDto?> AddArticleAsync(CreateArticleDto articleDto)
        {
            var imageUrl = await SaveImage(articleDto.PhotoPath);
            var article = new Article
            {
                Nom = articleDto.Nom,
                Reference = articleDto.Reference,
                Marque = articleDto.Marque,
                Description = articleDto.Description,
                PhotoPath = imageUrl,
                DateAchat = articleDto.DateAchat,
                DureeGarantieMois = articleDto.DureeGarantieMois,
                CategorieId = articleDto.CategorieId
            };

            var newArticle = await _repository.AddAsync(article);

            if (newArticle != null)
                return MapToDTO(newArticle);

            return null;
        }

        public async Task UpdateArticleAsync(UpdateArticleDto articleDto)
        {
            var article = await _repository.GetByIdAsync(articleDto.Id);
            var imageUrl = await SaveImage(articleDto.PhotoPath);
            if (article == null)
                throw new Exception("Article not found.");

            article.Nom = articleDto.Nom;
            article.Reference = articleDto.Reference;
            article.Marque = articleDto.Marque;
            article.Description = articleDto.Description;
            article.PhotoPath = imageUrl;
            article.DateAchat = articleDto.DateAchat;
            article.DureeGarantieMois = articleDto.DureeGarantieMois;
            article.CategorieId = articleDto.CategorieId;

            await _repository.UpdateAsync(article);
        }

        public async Task DeleteArticleAsync(int id)
        {
            await _repository.DeleteAsync(id);
        }
    }
}
