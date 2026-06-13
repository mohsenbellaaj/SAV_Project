using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Domaine.Enums;

namespace Domaine.Entities
{
    public class Intervention
    {
        public int Id { get; set; }
        public string Description { get; set; } = string.Empty;
        public StatutIntervention Statut { get; set; } = StatutIntervention.PLANIFIEE;
        public bool EstGratuite { get; set; }
        public decimal CoutMainOeuvre { get; set; }
        public DateTime DateIntervention { get; set; }
        public DateTime? DateCloture { get; set; }

        // FK
        public int ReclamationId { get; set; }
        public Reclamation Reclamation { get; set; } = null!;

        // Navigation
        public ICollection<Piece> Pieces { get; set; } = new List<Piece>();
        public Facture? Facture { get; set; }

        // Méthodes métier
        public void Demarrer() => Statut = StatutIntervention.EN_COURS;
        public void Terminer()
        {
            Statut = StatutIntervention.TERMINEE;
            DateCloture = DateTime.UtcNow;
        }
        public decimal CalculerCout()
        {
            if (EstGratuite) return 0;
            var coutPieces = Pieces.Sum(p => p.GetPrixTotal());
            return coutPieces + CoutMainOeuvre;
        }

    }
}

