using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.DTOs.Article
{
    public class FactureDto
    {
        public int Id { get; set; }
        public string Numero { get; set; } = string.Empty;
        public DateTime DateEmission { get; set; }
        public decimal CoutPieces { get; set; }
        public decimal CoutMainOeuvre { get; set; }
        public decimal MontantTotal { get; set; }
        public int InterventionId { get; set; }
    }
}
