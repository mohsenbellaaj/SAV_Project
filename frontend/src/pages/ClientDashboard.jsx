import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { AlertCircle, PlusCircle, CheckCircle, Clock, Archive, Package, Shield, FileText, ChevronRight, X } from 'lucide-react';

export default function ClientDashboard() {
  const [articles, setArticles] = useState([]);
  const [reclamations, setReclamations] = useState([]);
  const [showModal, setShowModal] = useState(false);
  
  // Form State
  const [selectedArticleId, setSelectedArticleId] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('NORMALE');
  
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [articlesData, reclamationsData] = await Promise.all([
        api.articles.getAll(),
        api.reclamations.getMyReclamations()
      ]);
      setArticles(articlesData || []);
      setReclamations(reclamationsData || []);
    } catch (err) {
      setError("Impossible de charger les données du tableau de bord.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleCreateReclamation = async (e) => {
    e.preventDefault();
    if (!selectedArticleId || !description) {
      setError("Veuillez sélectionner un article et décrire le problème.");
      return;
    }

    setFormLoading(true);
    setError('');
    setSuccess('');

    try {
      await api.reclamations.create(description, parseInt(selectedArticleId), priority);
      setSuccess("Réclamation soumise avec succès ! Nos techniciens vont l'étudier.");
      
      // Reset form
      setSelectedArticleId('');
      setDescription('');
      setPriority('NORMALE');
      
      // Refresh data
      setTimeout(() => {
        fetchDashboardData();
        setShowModal(false);
        setSuccess('');
      }, 1500);
    } catch (err) {
      setError(err.message || "Erreur lors de la création de la réclamation.");
    } finally {
      setFormLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    // 0: EN_ATTENTE, 1: EN_COURS, 2: RESOLUE, 3: REJETEE
    switch (status) {
      case 0:
        return <span className="badge badge-pending"><Clock size={12} style={{ marginRight: '4px' }} /> En attente</span>;
      case 1:
        return <span className="badge badge-progress"><Clock size={12} style={{ marginRight: '4px' }} /> En cours</span>;
      case 2:
        return <span className="badge badge-success"><CheckCircle size={12} style={{ marginRight: '4px' }} /> Résolue</span>;
      case 3:
        return <span className="badge badge-danger"><X size={12} style={{ marginRight: '4px' }} /> Rejetée</span>;
      default:
        return <span className="badge badge-pending">Inconnu</span>;
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div className="float-slow" style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          Chargement de votre espace client...
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      
      {/* Welcome banner */}
      <div className="glass-panel" style={{
        padding: '2rem',
        marginBottom: '2rem',
        background: 'linear-gradient(135deg, var(--primary-light), var(--accent-light))',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Espace Client AquaTherm</h2>
          <p style={{ color: 'var(--text-muted)' }}>Déclarez vos pannes et suivez vos réclamations en temps réel.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <PlusCircle size={18} />
          Nouvelle Réclamation
        </button>
      </div>

      {error && !showModal && (
        <div style={{
          background: 'var(--danger-light)',
          color: 'var(--danger)',
          padding: '1rem',
          borderRadius: 'var(--radius-md)',
          marginBottom: '1.5rem',
          display: 'flex',
          gap: '0.5rem',
          alignItems: 'center'
        }}>
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {/* Grid: Articles & Reclamations */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '2rem',
        alignItems: 'start'
      }}>
        
        {/* Left Column: My Articles */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <Package size={20} style={{ color: 'var(--primary)' }} />
            <h3 style={{ fontSize: '1.25rem' }}>Mes Équipements</h3>
          </div>

          {articles.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>Aucun équipement enregistré.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {articles.map((article) => (
                <div key={article.id} className="glass-card" style={{
                  padding: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  border: '1px solid var(--border)'
                }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div style={{
                      background: 'var(--primary-light)',
                      color: 'var(--primary)',
                      padding: '0.5rem',
                      borderRadius: 'var(--radius-md)'
                    }}>
                      <Shield size={20} />
                    </div>
                    <div>
                      <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>{article.nom}</h4>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Réf: {article.reference} | Marque: {article.marque}</p>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem' }}>
                    <span style={{
                      fontSize: '0.75rem',
                      fontWeight: 'bold',
                      color: article.estSousGarantie ? 'var(--success)' : 'var(--danger)',
                      background: article.estSousGarantie ? 'var(--success-light)' : 'var(--danger-light)',
                      padding: '0.15rem 0.5rem',
                      borderRadius: 'var(--radius-full)'
                    }}>
                      {article.estSousGarantie ? 'Sous Garantie' : 'Garantie Expirée'}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      Acheté le {new Date(article.dateAchat).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Reclamations History */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <FileText size={20} style={{ color: 'var(--accent)' }} />
            <h3 style={{ fontSize: '1.25rem' }}>Historique des réclamations</h3>
          </div>

          {reclamations.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>Aucune réclamation déclarée.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {reclamations.map((reclamation) => (
                <div key={reclamation.id} className="glass-card" style={{
                  padding: '1.2rem',
                  border: '1px solid var(--border)',
                  borderLeft: `4px solid ${
                    reclamation.statut === 2 ? 'var(--success)' : 
                    reclamation.statut === 3 ? 'var(--danger)' : 
                    reclamation.statut === 1 ? 'var(--primary)' : 'var(--warning)'
                  }`
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 'bold', fontSize: '0.95rem' }}>{reclamation.articleNom || 'Équipement'}</span>
                    {getStatusBadge(reclamation.statut)}
                  </div>
                  <p style={{ fontSize: '0.875rem', marginBottom: '0.75rem', color: 'var(--text-main)', opacity: 0.9 }}>
                    {reclamation.description}
                  </p>
                  
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                    borderTop: '1px solid var(--border)',
                    paddingTop: '0.5rem'
                  }}>
                    <span>Priorité: <strong style={{
                      color: reclamation.priorite === 'HAUTE' ? 'var(--danger)' : 'var(--text-main)'
                    }}>{reclamation.priorite}</strong></span>
                    <span>Créée le: {new Date(reclamation.dateCreation).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Modal: Add Reclamation */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          backdropFilter: 'blur(4px)'
        }}>
          <div className="glass-panel animate-slide" style={{
            width: '100%',
            maxWidth: '500px',
            padding: '2rem',
            position: 'relative'
          }}>
            <button onClick={() => setShowModal(false)} style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-muted)'
            }}>
              <X size={24} />
            </button>

            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Déclarer un problème</h3>

            {error && (
              <div style={{
                background: 'var(--danger-light)',
                color: 'var(--danger)',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                marginBottom: '1rem',
                fontSize: '0.85rem'
              }}>
                {error}
              </div>
            )}

            {success && (
              <div style={{
                background: 'var(--success-light)',
                color: 'var(--success)',
                padding: '0.75rem',
                borderRadius: 'var(--radius-md)',
                marginBottom: '1rem',
                fontSize: '0.85rem'
              }}>
                {success}
              </div>
            )}

            <form onSubmit={handleCreateReclamation}>
              <div className="form-group">
                <label className="form-label">Équipement concerné</label>
                <select
                  value={selectedArticleId}
                  onChange={(e) => setSelectedArticleId(e.target.value)}
                  className="form-input"
                  style={{ background: 'var(--bg-app)' }}
                  disabled={formLoading}
                >
                  <option value="">-- Choisir un équipement --</option>
                  {articles.map((article) => (
                    <option key={article.id} value={article.id}>
                      {article.nom} (Réf: {article.reference})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Priorité</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="form-input"
                  style={{ background: 'var(--bg-app)' }}
                  disabled={formLoading}
                >
                  <option value="BASSE">Basse</option>
                  <option value="NORMALE">Normale</option>
                  <option value="HAUTE">Haute (Urgent)</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: '2rem' }}>
                <label className="form-label">Description détaillée de la panne</label>
                <textarea
                  rows="4"
                  placeholder="Décrivez précisément le problème constaté..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="form-input"
                  style={{ resize: 'none' }}
                  disabled={formLoading}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setShowModal(false)}
                  disabled={formLoading}
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={formLoading}
                >
                  {formLoading ? 'Soumission...' : 'Soumettre la réclamation'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
