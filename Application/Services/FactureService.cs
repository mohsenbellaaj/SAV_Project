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
    public class FactureService : IFactureService
    {
        private readonly IFactureRepository _factureRepository;
        private readonly IInterventionRepository _interventionRepository;

        public FactureService(IFactureRepository factureRepository, IInterventionRepository interventionRepository)
        {
            _factureRepository = factureRepository;
            _interventionRepository = interventionRepository;
        }

        private FactureDto MapToDTO(Facture facture)
        {
            return new FactureDto
            {
                Id = facture.Id,
                Numero = facture.Numero,
                DateEmission = facture.DateEmission,
                CoutPieces = facture.CoutPieces,
                CoutMainOeuvre = facture.CoutMainOeuvre,
                MontantTotal = facture.MontantTotal,
                InterventionId = facture.InterventionId
            };
        }

        public async Task<IEnumerable<FactureDto>> GetAllFacturesAsync()
        {
            var factures = await _factureRepository.GetAllAsync();
            var dtos = new List<FactureDto>();
            foreach (var facture in factures)
            {
                dtos.Add(MapToDTO(facture));
            }
            return dtos;
        }

        public async Task<FactureDto?> GetFactureByIdAsync(int id)
        {
            var facture = await _factureRepository.GetByIdAsync(id);
            if (facture == null)
                return null;
            return MapToDTO(facture);
        }

        public async Task<FactureDto?> GetFactureByInterventionIdAsync(int interventionId)
        {
            var facture = await _factureRepository.GetByInterventionIdAsync(interventionId);
            if (facture == null)
                return null;
            return MapToDTO(facture);
        }

        public async Task<FactureDto?> GenererFactureAsync(int interventionId)
        {
            // ✅ 1. Vérifier si l'intervention existe
            var intervention = await _interventionRepository.GetByIdAsync(interventionId);
            if (intervention == null)
                throw new Exception($"Intervention {interventionId} non trouvée.");

            // ✅ 2. Vérifier si une facture existe déjà pour cette intervention
            var existingFacture = await _factureRepository.GetByInterventionIdAsync(interventionId);
            if (existingFacture != null)
            {
                // Option A: Retourner la facture existante
                return MapToDTO(existingFacture);

                // Option B: Lancer une exception (choisis selon ton besoin)
                // throw new Exception($"Une facture existe déjà pour l'intervention {interventionId}");
            }

            // ✅ 3. Créer la nouvelle facture
            var facture = new Facture
            {
                InterventionId = interventionId,
                DateEmission = DateTime.UtcNow
            };
            facture.Calculer(intervention);

            // ✅ 4. Sauvegarder
            var newFacture = await _factureRepository.AddAsync(facture);
            if (newFacture != null)
                return MapToDTO(newFacture);

            return null;
        }
    }
}