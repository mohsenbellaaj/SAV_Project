using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;

namespace Application.DTOs.Article
{
    public class ArticleDto
    {
        public int Id { get; set; }
        public string Nom { get; set; } = string.Empty;
        public string Reference { get; set; } = string.Empty;
        public string Marque { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string? PhotoPath { get; set; }
        public DateTime DateAchat { get; set; }
        public int DureeGarantieMois { get; set; }
        public bool EstSousGarantie { get; set; }
        public int CategorieId { get; set; }
        public string CategorieLibelle { get; set; } = string.Empty;
    }
}
