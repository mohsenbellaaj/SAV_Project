using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Domaine.Enums;
using Domaine.Entities;

namespace Application.DTOs.Article
{
    public class ReclamationDto
    {
        public int Id { get; set; }
        public string Description { get; set; } = string.Empty;
        public string Priorite { get; set; } = string.Empty;
        public StatutReclamation Statut { get; set; }
        public bool TypeGarantie { get; set; }
        public DateTime DateCreation { get; set; }
        public DateTime? DateCloture { get; set; }
        public string utilisateurId { get; set; } = string.Empty;
        
        public Utilisateur Utilisateur { get; set; } = null!;
        public string ClientNom { get; set; } = string.Empty;
        public int ArticleId { get; set; }
        public string ArticleNom { get; set; } = string.Empty;
    }
}
