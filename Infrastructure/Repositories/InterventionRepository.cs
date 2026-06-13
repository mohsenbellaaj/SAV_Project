using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Application.Interfaces.Repositories;
using Domaine.Entities;
using Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Repositories
{
    public class InterventionRepository : IInterventionRepository
    {
        private readonly ApplicationDbContext _context;

        public InterventionRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Intervention>> GetAllAsync()
        {
            return await _context.Interventions
                .AsNoTracking()
                
                .Include(i => i.Facture)
                .Include(i => i.Reclamation)
                .ToListAsync();
        }

        public async Task<Intervention?> GetByIdAsync(int id)
        {
            return await _context.Interventions
                .AsNoTracking()
                
                .Include(i => i.Facture)
                .Include(i => i.Reclamation)
                .FirstOrDefaultAsync(i => i.Id == id);
        }

        public async Task<Intervention?> AddAsync(Intervention intervention)
        {
            await _context.Interventions.AddAsync(intervention);
            await _context.SaveChangesAsync();
            return intervention;
        }

        public async Task UpdateAsync(Intervention intervention)
        {
            _context.Interventions.Update(intervention);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var intervention = await _context.Interventions.FindAsync(id);
            if (intervention != null)
            {
                _context.Interventions.Remove(intervention);
                await _context.SaveChangesAsync();
            }
        }
    }
}