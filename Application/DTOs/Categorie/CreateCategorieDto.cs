using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.DTOs.Article
{
    public class CreateCategorieDto
    {
        public string Libelle { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
    }

}
