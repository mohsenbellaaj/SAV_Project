using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Application.DTOs.Piece;
using Domaine.Enums;

namespace Application.DTOs.Article
{
    public class InterventionDto
    {
        public int Id { get; set; }
        public string Description { get; set; } = string.Empty;
        public StatutIntervention Statut { get; set; }
        public bool EstGratuite { get; set; }
        public decimal CoutMainOeuvre { get; set; }
        public decimal CoutTotal { get; set; }
        public DateTime DateIntervention { get; set; }
        public DateTime? DateCloture { get; set; }
        public int ReclamationId { get; set; }
        public List<PieceDto> Pieces { get; set; } = new();
    }
}

