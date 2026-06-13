using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Application.DTOs.Article;

namespace Application.Interfaces.Services
{
    public interface IFactureService
    {
        Task<IEnumerable<FactureDto>> GetAllFacturesAsync();
        Task<FactureDto?> GetFactureByIdAsync(int id);
        Task<FactureDto?> GetFactureByInterventionIdAsync(int interventionId);
        Task<FactureDto?> GenererFactureAsync(int interventionId);
    }
}
