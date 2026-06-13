using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Application.DTOs.Article;
using Application.DTOs.Reclamation;

namespace Application.Interfaces.Services
{
    public interface IReclamationService
    {
        Task<IEnumerable<ReclamationDto>> GetAllReclamationsAsync();

        Task<ReclamationDto?> GetReclamationByIdAsync(int id);

        Task<ReclamationDto?> AddReclamationAsync(
            CreateReclamationDto reclamationDto,
            string userId);

        Task<IEnumerable<ReclamationDto>> GetReclamationsByUserIdAsync(string userId);

        Task UpdateStatutAsync(int id, UpdateStatutReclamationDto dto);

        Task DeleteReclamationAsync(int id);
    }
}
