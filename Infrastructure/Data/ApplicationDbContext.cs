using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Domaine.Entities;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

    namespace Infrastructure.Data
    {
        public class ApplicationDbContext : IdentityDbContext<Utilisateur>
        {
            public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
                : base(options)
            {
            }

            public DbSet<Article> Articles { get; set; }
            public DbSet<Categorie> Categories { get; set; }
            public DbSet<Intervention> Interventions { get; set; }

            public DbSet<Piece> Pieces { get; set; }
            public DbSet<Facture> Factures { get; set; }
         
            public DbSet<Reclamation> Reclamations { get; set; }
           

            
    }
}