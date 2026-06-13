using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http.Json;
using System.Text;
using System.Threading.Tasks;
using Application.DTOs.Article;
using Application.DTOs.Reclamation;
using Application.Interfaces.Repositories;
using Application.Interfaces.Services;
using Domaine.Entities;

namespace Application.Services
{
    public class ReclamationService : IReclamationService
    {
        private readonly IReclamationRepository _repository;
        private readonly HttpClient _httpClient;

        public ReclamationService(
    IReclamationRepository repository,
    IHttpClientFactory httpClientFactory)
        {
            _repository = repository;
            _httpClient = httpClientFactory.CreateClient();
        }

        private ReclamationDto MapToDTO(Reclamation reclamation)
        {
            return new ReclamationDto
            {
                Id = reclamation.Id,
                Description = reclamation.Description,
                Priorite = reclamation.Priorite,
                Statut = reclamation.Statut,
                TypeGarantie = reclamation.TypeGarantie,
                DateCreation = reclamation.DateCreation,
                DateCloture = reclamation.DateCloture,
                utilisateurId = reclamation.utilisateurId,
                ClientNom = reclamation.Utilisateur != null
                    ? $"{reclamation.Utilisateur.FirstName} {reclamation.Utilisateur.LastName}"
                    : string.Empty,
                ArticleId = reclamation.ArticleId,
                ArticleNom = reclamation.Article != null ? reclamation.Article.Nom : string.Empty
            };
        }

        public async Task<IEnumerable<ReclamationDto>> GetAllReclamationsAsync()
        {
            var reclamations = await _repository.GetAllAsync();
            var dtos = new List<ReclamationDto>();
            foreach (var reclamation in reclamations)
            {
                dtos.Add(MapToDTO(reclamation));
            }
            return dtos;
        }

        public async Task<ReclamationDto?> GetReclamationByIdAsync(int id)
        {
            var reclamation = await _repository.GetByIdAsync(id);
            if (reclamation == null)
                return null;
            return MapToDTO(reclamation);
        }

        public async Task<ReclamationDto?> AddReclamationAsync(
            CreateReclamationDto reclamationDto,
            string userId)
        {
            var reclamation = new Reclamation
            {
                Description = reclamationDto.Description,
                Priorite = reclamationDto.Priorite,
                ArticleId = reclamationDto.ArticleId,
                utilisateurId = userId
            };

            var newReclamation = await _repository.AddAsync(reclamation);

            if (newReclamation != null)
            {
                // Données envoyées à n8n
                var webhookData = new
                {
                    reclamationId = newReclamation.Id,
                    description = newReclamation.Description,
                    priorite = newReclamation.Priorite,
                    articleId = newReclamation.ArticleId,
                    dateCreation = newReclamation.DateCreation
                };

                // Appel webhook n8n
                await _httpClient.PostAsJsonAsync(
                    "http://localhost:5678/webhook-test/316d5872-0643-4553-93f2-de3896f68289",
                    webhookData
                );

                return MapToDTO(newReclamation);
            }

            return null;
        }
        public async Task<IEnumerable<ReclamationDto>> GetReclamationsByUserIdAsync(string userId)
        {
            var reclamations = await _repository.GetByUserIdAsync(userId);

            return reclamations.Select(r => MapToDTO(r));
        }
        public async Task UpdateStatutAsync(int id, UpdateStatutReclamationDto dto)
        {
            var reclamation = await _repository.GetByIdAsync(id);
            if (reclamation == null)
                throw new Exception("Reclamation not found.");
            reclamation.Statut = dto.Statut;
            await _repository.UpdateAsync(reclamation);
        }

        public async Task DeleteReclamationAsync(int id)
        {
            await _repository.DeleteAsync(id);
        }

       
    }
}