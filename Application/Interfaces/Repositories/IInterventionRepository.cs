using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Domaine.Entities;

namespace Application.Interfaces.Repositories
{
    public interface IInterventionRepository
    {
        Task<IEnumerable<Intervention>> GetAllAsync();
        Task<Intervention?> GetByIdAsync(int id);
        Task<Intervention?> AddAsync(Intervention intervention);
        Task UpdateAsync(Intervention intervention);
        Task DeleteAsync(int id);
    }
}
