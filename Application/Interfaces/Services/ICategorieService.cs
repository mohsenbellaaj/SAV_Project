using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Application.DTOs.Article;

namespace Application.Interfaces.Services
{
    public interface ICategorieService
    {
        Task<IEnumerable<CategorieDto>> GetAllCategoriesAsync();
        Task<CategorieDto?> GetCategorieByIdAsync(int id);
        Task<CategorieDto?> AddCategorieAsync(CreateCategorieDto categorieDto);
        Task UpdateCategorieAsync(CategorieDto categorieDto);
        Task DeleteCategorieAsync(int id);
    }
}
