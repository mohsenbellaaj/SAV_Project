using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domaine.Entities
{
    public class Facture
    {
        public int Id { get; set; }
        public string Numero { get; set; } = string.Empty;
        public DateTime DateEmission { get; set; } = DateTime.UtcNow;
        public decimal CoutPieces { get; set; }
        public decimal CoutMainOeuvre { get; set; }
        public decimal MontantTotal => CoutPieces + CoutMainOeuvre;

        // FK
        public int InterventionId { get; set; }
        public Intervention Intervention { get; set; } = null!;

        public void Calculer(Intervention intervention)
        {
            CoutPieces = intervention.Pieces.Sum(p => p.GetPrixTotal());
            CoutMainOeuvre = intervention.CoutMainOeuvre;
            Numero = $"FAC-{DateTime.UtcNow:yyyyMMdd}-{Guid.NewGuid().ToString()[..4].ToUpper()}";
        }
    }
}