using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domaine.Entities
{
    public class Article
    {
        public int Id { get; set; }
        public string Nom { get; set; } = string.Empty;
        public string Reference { get; set; } = string.Empty;
        public string Marque { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string? PhotoPath { get; set; }
        public DateTime DateAchat { get; set; }
        public int DureeGarantieMois { get; set; }

        // FK
        public int CategorieId { get; set; }
        public Categorie Categorie { get; set; } = null!;

        // Navigation
        public ICollection<Reclamation> Reclamations { get; set; } = new List<Reclamation>();

        // Méthode métier
        public bool EstSousGarantie()
        {
            return DateTime.UtcNow <= DateAchat.AddMonths(DureeGarantieMois);
        }
    }
}
