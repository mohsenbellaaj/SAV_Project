using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Domaine.Enums;

namespace Application.DTOs.Article
{
    public class UpdateInterventionDto
    {
        public int Id { get; set; }
        public string Description { get; set; } = string.Empty;
        public StatutIntervention Statut { get; set; }
        public decimal CoutMainOeuvre { get; set; }
    }
}
