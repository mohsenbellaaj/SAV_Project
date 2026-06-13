using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Identity;


namespace Domaine.Entities
{
    public class Utilisateur : IdentityUser
    {
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public string Adresse { get; set; } = string.Empty;

        [Required(ErrorMessage = "CIN est obligatoire")]
        [RegularExpression(@"^\d{8}$", ErrorMessage = "CIN doit contenir exactement 8 chiffres")]
        public string CIN { get; set; } = string.Empty;


        public string? ImageUrl { get; set; }

        
        public ICollection<Reclamation> Reclamations { get; set; } = new List<Reclamation>();
        
    }
}
