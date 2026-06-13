using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Application.DTOs.Article;
using Application.DTOs.Piece;
using Application.Interfaces.Repositories;
using Application.Interfaces.Services;
using Domaine.Entities;

namespace Application.Services
{
    public class InterventionService : IInterventionService
    {
        private readonly IInterventionRepository _repository;

        public InterventionService(IInterventionRepository repository)
        {
            _repository = repository;
        }

        private InterventionDto MapToDTO(Intervention intervention)
        {
            return new InterventionDto
            {
                Id = intervention.Id,
                Description = intervention.Description,
                Statut = intervention.Statut,
                EstGratuite = intervention.EstGratuite,
                CoutMainOeuvre = intervention.CoutMainOeuvre,
                CoutTotal = intervention.CalculerCout(),
                DateIntervention = intervention.DateIntervention,
                DateCloture = intervention.DateCloture,
                ReclamationId = (int)intervention.ReclamationId,
                Pieces = intervention.Pieces.Select(p => new PieceDto
                {
                    Id = p.Id,
                    Designation = p.Designation,
                    Reference = p.Reference,
                    PrixUnitaire = p.PrixUnitaire,
                    Quantite = p.Quantite,
                    PrixTotal = p.GetPrixTotal()
                }).ToList()
            };
        }

        public async Task<IEnumerable<InterventionDto>> GetAllInterventionsAsync()
        {
            var interventions = await _repository.GetAllAsync();
            var dtos = new List<InterventionDto>();
            foreach (var intervention in interventions)
            {
                dtos.Add(MapToDTO(intervention));
            }
            return dtos;
        }

        public async Task<InterventionDto?> GetInterventionByIdAsync(int id)
        {
            var intervention = await _repository.GetByIdAsync(id);
            if (intervention == null)
                return null;
            return MapToDTO(intervention);
        }

        public async Task<InterventionDto?> AddInterventionAsync(CreateInterventionDto interventionDto)
        {
            var intervention = new Intervention
            {
                Description = interventionDto.Description,
                CoutMainOeuvre = interventionDto.CoutMainOeuvre,
                DateIntervention = interventionDto.DateIntervention,
                ReclamationId = interventionDto.ReclamationId
            };
            var newIntervention = await _repository.AddAsync(intervention);
            if (newIntervention != null)
                return MapToDTO(newIntervention);
            return null;
        }

        public async Task UpdateInterventionAsync(UpdateInterventionDto interventionDto)
        {
            var intervention = await _repository.GetByIdAsync(interventionDto.Id);
            if (intervention == null)
                throw new Exception("Intervention not found.");
            intervention.Description = interventionDto.Description;
            intervention.Statut = interventionDto.Statut;
            intervention.CoutMainOeuvre = interventionDto.CoutMainOeuvre;
            await _repository.UpdateAsync(intervention);
        }

        public async Task DeleteInterventionAsync(int id)
        {
            await _repository.DeleteAsync(id);
        }
    }
}