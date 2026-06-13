using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;

namespace Application.DTOs.Article
{
    public class CreateArticleDto
    {
        public string Nom { get; set; } = string.Empty;
        public string Reference { get; set; } = string.Empty;
        public string Marque { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public DateTime DateAchat { get; set; }
        public int DureeGarantieMois { get; set; }
        [Required]
        public int CategorieId { get; set; }
        public IFormFile? PhotoPath { get; set; }
    }
}
