using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domaine.Entities
{
    public class Piece
    {
        public int Id { get; set; }
        public string Designation { get; set; } = string.Empty;
        public string Reference { get; set; } = string.Empty;
        public decimal PrixUnitaire { get; set; }
        public int Quantite { get; set; }

        // FK
        public int InterventionId { get; set; }
        public Intervention Intervention { get; set; } = null!;

        public decimal GetPrixTotal() => PrixUnitaire * Quantite;
    }
}