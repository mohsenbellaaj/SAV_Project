using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Domaine.Enums;

namespace Domaine.Entities
{
    public class Reclamation
    {
        public int Id { get; set; }
        public string Description { get; set; } = string.Empty;
        public string Priorite { get; set; } = "NORMALE";
        public StatutReclamation Statut { get; set; } = StatutReclamation.EN_ATTENTE;
        public bool TypeGarantie { get; set; }
        public DateTime DateCreation { get; set; } = DateTime.UtcNow;
        public DateTime? DateCloture { get; set; }
        public string utilisateurId { get; set; } = string.Empty;
        public Utilisateur Utilisateur { get; set; } = null!;


        public int ArticleId { get; set; }
        public Article Article { get; set; } = null!;

        // Navigation
        public Intervention? Intervention { get; set; }

        // Méthodes métier
        public void Soumettre() => Statut = StatutReclamation.EN_ATTENTE;
        public void Cloturer()
        {
            Statut = StatutReclamation.RESOLUE;
            DateCloture = DateTime.UtcNow;
        }
        public void Rejeter()
        {
            Statut = StatutReclamation.REJETEE;
            DateCloture = DateTime.UtcNow;
        }
    }
}
