using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.DTOs.Article
{
    public class CreateReclamationDto
    {
        public int Id { get; set; } 
        public string Description { get; set; } = string.Empty;
        public string Priorite { get; set; } = "NORMALE";
        public int ArticleId { get; set; }
    }
}
