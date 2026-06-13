using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Application.DTOs.Article;

namespace Application.Interfaces.Services
{
    public interface IArticleService
    {
        Task<IEnumerable<ArticleDto>> GetAllArticlesAsync();
        Task<ArticleDto?> GetArticleByIdAsync(int id);
        Task<ArticleDto?> AddArticleAsync(CreateArticleDto articleDto);
        Task UpdateArticleAsync(UpdateArticleDto articleDto);
        Task DeleteArticleAsync(int id);
    }
}
