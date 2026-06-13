using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;


namespace Application.DTOs.Article
{
    public class CreateInterventionDto
    {
        public int Id { get; set; }    
        public string Description { get; set; } = string.Empty;
        public decimal CoutMainOeuvre { get; set; }
        public DateTime DateIntervention { get; set; }
        public int ReclamationId { get; set; }
      
    }
}
