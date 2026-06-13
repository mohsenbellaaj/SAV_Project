using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Application.DTOs.Article;
using Application.Interfaces.Repositories;
using Application.Interfaces.Services;
using Domaine.Entities;

namespace Application.Services
{
    public class CategorieService : ICategorieService
    {
        private readonly ICategorieRepository _repository;

        public CategorieService(ICategorieRepository repository)
        {
            _repository = repository;
        }

        private CategorieDto MapToDTO(Categorie categorie)
        {
            return new CategorieDto
            {
                Id = categorie.Id,
                Libelle = categorie.Libelle,
                Description = categorie.Description
            };
        }

        public async Task<IEnumerable<CategorieDto>> GetAllCategoriesAsync()
        {
            var categories = await _repository.GetAllAsync();
            var dtos = new List<CategorieDto>();
            foreach (var categorie in categories)
            {
                dtos.Add(MapToDTO(categorie));
            }
            return dtos;
        }

        public async Task<CategorieDto?> GetCategorieByIdAsync(int id)
        {
            var categorie = await _repository.GetByIdAsync(id);
            if (categorie == null)
                return null;
            return MapToDTO(categorie);
        }

        public async Task<CategorieDto?> AddCategorieAsync(CreateCategorieDto categorieDto)
        {
            var categorie = new Categorie
            {
                Libelle = categorieDto.Libelle,
                Description = categorieDto.Description
            };
            var newCategorie = await _repository.AddAsync(categorie);
            if (newCategorie != null)
                return MapToDTO(newCategorie);
            return null;
        }

        public async Task UpdateCategorieAsync(CategorieDto categorieDto)
        {
            var categorie = await _repository.GetByIdAsync(categorieDto.Id);
            if (categorie == null)
                throw new Exception("Categorie not found.");
            categorie.Libelle = categorieDto.Libelle;
            categorie.Description = categorieDto.Description;
            await _repository.UpdateAsync(categorie);
        }

        public async Task DeleteCategorieAsync(int id)
        {
            await _repository.DeleteAsync(id);
        }
    }
}