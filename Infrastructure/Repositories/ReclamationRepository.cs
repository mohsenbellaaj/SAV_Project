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
    public class ReclamationRepository : IReclamationRepository
    {
        private readonly ApplicationDbContext _context;

        public ReclamationRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Reclamation>> GetAllAsync()
        {
            return await _context.Reclamations
                .AsNoTracking()
              
                .Include(r => r.Article)
                .Include(r => r.Intervention)
                .ToListAsync();
        }

        public async Task<Reclamation?> GetByIdAsync(int id)
        {
            return await _context.Reclamations
                .AsNoTracking()
                .Include(r => r.Article)
                .Include(r => r.Intervention)
                .FirstOrDefaultAsync(r => r.Id == id);
        }

        public async Task<Reclamation?> AddAsync(Reclamation reclamation)
        {
            await _context.Reclamations.AddAsync(reclamation);
            await _context.SaveChangesAsync();
            return reclamation;
        }

        public async Task UpdateAsync(Reclamation reclamation)
        {
            _context.Reclamations.Update(reclamation);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var reclamation = await _context.Reclamations.FindAsync(id);
            if (reclamation != null)
            {
                _context.Reclamations.Remove(reclamation);
                await _context.SaveChangesAsync();
            }
        }
        public async Task<IEnumerable<Reclamation>> GetByUserIdAsync(string userId)
        {
            return await _context.Reclamations
                .AsNoTracking()
                .Where(r => r.utilisateurId == userId)
                .Include(r => r.Article)
                .Include(r => r.Utilisateur)
                .ToListAsync();
        }
    }
}