using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Domaine.Entities;

namespace Application.Interfaces.Repositories
{
    public interface IReclamationRepository
    {
        Task<IEnumerable<Reclamation>> GetAllAsync();
        Task<Reclamation?> GetByIdAsync(int id);
        Task<Reclamation?> AddAsync(Reclamation reclamation);
        Task UpdateAsync(Reclamation reclamation);
        Task DeleteAsync(int id);
        Task<IEnumerable<Reclamation>> GetByUserIdAsync(string userId);
    }
}
