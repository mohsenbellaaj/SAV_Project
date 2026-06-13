using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Domaine.Entities;

namespace Application.Interfaces.Repositories
{
    public interface IFactureRepository
    {
        Task<IEnumerable<Facture>> GetAllAsync();
        Task<Facture?> GetByIdAsync(int id);
        Task<Facture?> GetByInterventionIdAsync(int interventionId);
        Task<Facture?> AddAsync(Facture facture);
        Task UpdateAsync(Facture facture);
        Task DeleteAsync(int id);
    }
}
