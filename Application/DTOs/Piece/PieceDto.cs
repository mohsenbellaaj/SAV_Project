using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.DTOs.Piece
{
    public class PieceDto
    {
        public int Id { get; set; }
        public string Designation { get; set; } = string.Empty;
        public string Reference { get; set; } = string.Empty;
        public decimal PrixUnitaire { get; set; }
        public int Quantite { get; set; }
        public decimal PrixTotal { get; set; }
    }
}