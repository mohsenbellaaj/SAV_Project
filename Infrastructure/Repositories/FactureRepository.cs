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
    public class FactureRepository : IFactureRepository
    {
        private readonly ApplicationDbContext _context;

        public FactureRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Facture>> GetAllAsync()
        {
            return await _context.Factures
                .AsNoTracking()
                .Include(f => f.Intervention)
                .ToListAsync();
        }

        public async Task<Facture?> GetByIdAsync(int id)
        {
            return await _context.Factures
                .AsNoTracking()
                .Include(f => f.Intervention)
                .FirstOrDefaultAsync(f => f.Id == id);
        }

        public async Task<Facture?> GetByInterventionIdAsync(int interventionId)
        {
            return await _context.Factures
                .AsNoTracking()
                .Include(f => f.Intervention)
                .FirstOrDefaultAsync(f => f.InterventionId == interventionId);
        }

        public async Task<Facture?> AddAsync(Facture facture)
        {
            await _context.Factures.AddAsync(facture);
            await _context.SaveChangesAsync();
            return facture;
        }

        public async Task UpdateAsync(Facture facture)
        {
            _context.Factures.Update(facture);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var facture = await _context.Factures.FindAsync(id);
            if (facture != null)
            {
                _context.Factures.Remove(facture);
                await _context.SaveChangesAsync();
            }
        }
    }
}