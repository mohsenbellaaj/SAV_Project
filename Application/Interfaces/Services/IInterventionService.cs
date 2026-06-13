using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Application.DTOs.Article;

namespace Application.Interfaces.Services
{
    public interface IInterventionService
    {
        Task<IEnumerable<InterventionDto>> GetAllInterventionsAsync();
        Task<InterventionDto?> GetInterventionByIdAsync(int id);
        Task<InterventionDto?> AddInterventionAsync(CreateInterventionDto interventionDto);
        Task UpdateInterventionAsync(UpdateInterventionDto interventionDto);
        Task DeleteInterventionAsync(int id);
    }
}
