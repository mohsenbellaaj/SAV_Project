import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { 
  AlertCircle, CheckCircle, Clock, X, Wrench, FileText, Package, List, 
  TrendingUp, Activity, CreditCard, Plus, Edit2, Trash2, Calendar, FileCheck
} from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('reclamations');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Data lists
  const [reclamations, setReclamations] = useState([]);
  const [interventions, setInterventions] = useState([]);
  const [factures, setFactures] = useState([]);
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);

  // Modals state
  const [showInterventionModal, setShowInterventionModal] = useState(false);
  const [showArticleModal, setShowArticleModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [selectedReclamationId, setSelectedReclamationId] = useState(null);

  // Form states - Intervention
  const [intDescription, setIntDescription] = useState('');
  const [intCoutMainOeuvre, setIntCoutMainOeuvre] = useState('');
  const [intDate, setIntDate] = useState('');
  
  // Form states - Article
  const [artNom, setArtNom] = useState('');
  const [artRef, setArtRef] = useState('');
  const [artMarque, setArtMarque] = useState('');
  const [artDesc, setArtDesc] = useState('');
  const [artDateAchat, setArtDateAchat] = useState('');
  const [artGarantie, setArtGarantie] = useState('12');
  const [artCatId, setArtCatId] = useState('');
  const [artPhoto, setArtPhoto] = useState(null);

  // Form states - Category
  const [catLibelle, setCatLibelle] = useState('');
  const [catDesc, setCatDesc] = useState('');

  // Fetch all admin data
  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [recData, intData, facData, artData, catData] = await Promise.all([
        api.reclamations.getAll(),
        api.interventions.getAll(),
        api.factures.getAll(),
        api.articles.getAll(),
        api.categories.getAll()
      ]);
      setReclamations(recData || []);
      setInterventions(intData || []);
      setFactures(facData || []);
      setArticles(artData || []);
      setCategories(catData || []);
    } catch (err) {
      setError("Impossible de charger les données d'administration.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // Actions
  const handleUpdateReclamationStatus = async (id, statusInt) => {
    try {
      await api.reclamations.updateStatus(id, statusInt);
      fetchAllData();
    } catch (err) {
      alert("Erreur de mise à jour: " + err.message);
    }
  };

  const handleUpdateInterventionStatus = async (id, description, statusInt, coutMainOeuvre) => {
    try {
      await api.interventions.update(id, description, statusInt, coutMainOeuvre);
      fetchAllData();
    } catch (err) {
      alert("Erreur de mise à jour: " + err.message);
    }
  };

  const handleCreateIntervention = async (e) => {
    e.preventDefault();
    if (!intDescription || !intCoutMainOeuvre || !intDate || !selectedReclamationId) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    try {
      await api.interventions.create(
        intDescription,
        parseFloat(intCoutMainOeuvre),
        intDate,
        selectedReclamationId
      );
      // Automatically update the reclamation status to "EN_COURS" (1)
      await api.reclamations.updateStatus(selectedReclamationId, 1);
      
      setShowInterventionModal(false);
      setIntDescription('');
      setIntCoutMainOeuvre('');
      setIntDate('');
      fetchAllData();
    } catch (err) {
      alert("Erreur de création: " + err.message);
    }
  };

  const handleGenerateFacture = async (interventionId) => {
    try {
      await api.factures.generer(interventionId);
      // Fetch data to refresh factures tab
      await fetchAllData();
      setActiveTab('factures');
    } catch (err) {
      alert("Erreur lors de la génération de la facture: " + err.message);
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    if (!catLibelle) {
      alert("Le libellé est requis");
      return;
    }

    try {
      await api.categories.create(catLibelle, catDesc);
      setShowCategoryModal(false);
      setCatLibelle('');
      setCatDesc('');
      fetchAllData();
    } catch (err) {
      alert("Erreur lors de la création de la catégorie: " + err.message);
    }
  };

  const handleCreateArticle = async (e) => {
    e.preventDefault();
    if (!artNom || !artRef || !artMarque || !artCatId || !artDateAchat) {
      alert("Champs obligatoires manquants.");
      return;
    }

    const formData = new FormData();
    formData.append('Nom', artNom);
    formData.append('Reference', artRef);
    formData.append('Marque', artMarque);
    formData.append('Description', artDesc);
    formData.append('DateAchat', artDateAchat);
    formData.append('DureeGarantieMois', parseInt(artGarantie));
    formData.append('CategorieId', parseInt(artCatId));
    if (artPhoto) {
      formData.append('PhotoPath', artPhoto);
    }

    try {
      await api.articles.create(formData);
      setShowArticleModal(false);
      setArtNom('');
      setArtRef('');
      setArtMarque('');
      setArtDesc('');
      setArtDateAchat('');
      setArtGarantie('12');
      setArtCatId('');
      setArtPhoto(null);
      fetchAllData();
    } catch (err) {
      alert("Erreur de création de l'article: " + err.message);
    }
  };

  const handleDeleteArticle = async (id) => {
    if (!confirm("Voulez-vous supprimer cet article ?")) return;
    try {
      await api.articles.delete(id);
      fetchAllData();
    } catch (err) {
      alert("Erreur de suppression: " + err.message);
    }
  };

  // Helper getters
  const getReclamationStatusLabel = (status) => {
    switch (status) {
      case 0: return <span className="badge badge-pending">En attente</span>;
      case 1: return <span className="badge badge-progress">En cours</span>;
      case 2: return <span className="badge badge-success">Résolue</span>;
      case 3: return <span className="badge badge-danger">Rejetée</span>;
      default: return <span className="badge badge-pending">Inconnu</span>;
    }
  };

  const getInterventionStatusLabel = (status) => {
    switch (status) {
      case 0: return <span className="badge badge-pending">Planifiée</span>;
      case 1: return <span className="badge badge-progress">En cours</span>;
      case 2: return <span className="badge badge-success">Terminée</span>;
      case 3: return <span className="badge badge-danger">Annulée</span>;
      default: return <span className="badge badge-pending">Inconnu</span>;
    }
  };

  // Stats
  const stats = {
    pendingReclamations: reclamations.filter(r => r.statut === 0).length,
    activeInterventions: interventions.filter(i => i.statut === 0 || i.statut === 1).length,
    totalFactures: factures.reduce((acc, f) => acc + f.montantTotal, 0)
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div className="float-slow" style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          Chargement de l'espace administration...
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
      
      {/* Admin stats widgets */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', background: 'var(--warning-light)', color: 'var(--warning)', borderRadius: 'var(--radius-md)' }}>
            <Activity size={24} />
          </div>
          <div>
            <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Réclamations En Attente</h4>
            <p style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{stats.pendingReclamations}</p>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: 'var(--radius-md)' }}>
            <Wrench size={24} />
          </div>
          <div>
            <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Interventions Actives</h4>
            <p style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{stats.activeInterventions}</p>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', background: 'var(--success-light)', color: 'var(--success)', borderRadius: 'var(--radius-md)' }}>
            <CreditCard size={24} />
          </div>
          <div>
            <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Chiffre d'Affaires Facturé</h4>
            <p style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{stats.totalFactures.toFixed(2)} TND</p>
          </div>
        </div>
      </div>

      {/* Tabs list */}
      <div style={{
        display: 'flex',
        borderBottom: '1px solid var(--border)',
        marginBottom: '2rem',
        gap: '0.5rem'
      }}>
        {[
          { id: 'reclamations', label: 'Réclamations', icon: <AlertCircle size={16} /> },
          { id: 'interventions', label: 'Interventions', icon: <Wrench size={16} /> },
          { id: 'factures', label: 'Factures', icon: <FileText size={16} /> },
          { id: 'catalog', label: 'Produits & Catégories', icon: <Package size={16} /> }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="btn btn-ghost"
            style={{
              padding: '0.75rem 1.25rem',
              borderBottom: activeTab === tab.id ? '3px solid var(--primary)' : '3px solid transparent',
              borderRadius: 0,
              color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontWeight: activeTab === tab.id ? '700' : '500'
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB CONTENT: RECLAMATIONS */}
      {activeTab === 'reclamations' && (
        <div className="glass-panel animate-fade" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem' }}>Suivi des réclamations clients</h3>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{reclamations.length} réclamation(s) au total</span>
          </div>

          <div className="custom-table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Article</th>
                  <th>Description</th>
                  <th>Garantie</th>
                  <th>Priorité</th>
                  <th>Date Création</th>
                  <th>Statut</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {reclamations.length === 0 ? (
                  <tr>
                    <td colSpan="8" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>Aucune réclamation.</td>
                  </tr>
                ) : (
                  reclamations.map((rec) => (
                    <tr key={rec.id}>
                      <td style={{ fontWeight: 600 }}>{rec.clientNom || rec.utilisateur?.username || 'Client'}</td>
                      <td>{rec.articleNom}</td>
                      <td style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {rec.description}
                      </td>
                      <td>
                        <span style={{
                          fontSize: '0.75rem',
                          color: rec.typeGarantie ? 'var(--success)' : 'var(--danger)',
                          fontWeight: 'bold'
                        }}>
                          {rec.typeGarantie ? 'Oui' : 'Non'}
                        </span>
                      </td>
                      <td>
                        <span style={{
                          color: rec.priorite === 'HAUTE' ? 'var(--danger)' : 'var(--text-main)',
                          fontWeight: rec.priorite === 'HAUTE' ? 'bold' : 'normal'
                        }}>
                          {rec.priorite}
                        </span>
                      </td>
                      <td>{new Date(rec.dateCreation).toLocaleDateString()}</td>
                      <td>{getReclamationStatusLabel(rec.statut)}</td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                          {rec.statut === 0 && (
                            <>
                              <button 
                                onClick={() => {
                                  setSelectedReclamationId(rec.id);
                                  setShowInterventionModal(true);
                                }}
                                className="btn btn-secondary" 
                                style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                              >
                                Planifier Intervention
                              </button>
                              <button 
                                onClick={() => handleUpdateReclamationStatus(rec.id, 3)}
                                className="btn btn-danger" 
                                style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                              >
                                Rejeter
                              </button>
                            </>
                          )}
                          {rec.statut === 1 && (
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic', padding: '0.35rem' }}>
                              Intervention en cours
                            </span>
                          )}
                          {rec.statut === 2 && (
                            <span style={{ fontSize: '0.8rem', color: 'var(--success)', fontWeight: 'bold', padding: '0.35rem' }}>
                              Résolue
                            </span>
                          )}
                          {rec.statut === 3 && (
                            <span style={{ fontSize: '0.8rem', color: 'var(--danger)', fontWeight: 'bold', padding: '0.35rem' }}>
                              Rejetée
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB CONTENT: INTERVENTIONS */}
      {activeTab === 'interventions' && (
        <div className="glass-panel animate-fade" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem' }}>Plannings & Interventions</h3>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{interventions.length} intervention(s) au total</span>
          </div>

          <div className="custom-table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Date Intervention</th>
                  <th>Garantie (Gratuit)</th>
                  <th>Coût Main d'œuvre</th>
                  <th>Coût Total</th>
                  <th>Statut</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {interventions.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>Aucune intervention planifiée.</td>
                  </tr>
                ) : (
                  interventions.map((int) => (
                    <tr key={int.id}>
                      <td style={{ fontWeight: 600 }}>{int.description}</td>
                      <td>{new Date(int.dateIntervention).toLocaleDateString()}</td>
                      <td>{int.estGratuite ? 'Gratuite (Garantie)' : 'Payante'}</td>
                      <td>{int.coutMainOeuvre.toFixed(2)} TND</td>
                      <td style={{ fontWeight: 'bold' }}>{int.coutTotal.toFixed(2)} TND</td>
                      <td>{getInterventionStatusLabel(int.statut)}</td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                          {int.statut === 0 && (
                            <button 
                              onClick={() => handleUpdateInterventionStatus(int.id, int.description, 1, int.coutMainOeuvre)}
                              className="btn btn-secondary" 
                              style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                            >
                              Démarrer
                            </button>
                          )}
                          {int.statut === 1 && (
                            <button 
                              onClick={() => handleUpdateInterventionStatus(int.id, int.description, 2, int.coutMainOeuvre)}
                              className="btn btn-primary" 
                              style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}
                            >
                              Terminer
                            </button>
                          )}
                          {int.statut === 2 && (
                            // Check if a invoice has already been generated
                            !factures.some(f => f.interventionId === int.id) ? (
                              <button 
                                onClick={() => handleGenerateFacture(int.id)}
                                className="btn btn-accent" 
                                style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', gap: '0.25rem' }}
                              >
                                <FileCheck size={14} /> Générer Facture
                              </button>
                            ) : (
                              <span style={{ fontSize: '0.8rem', color: 'var(--success)', fontWeight: 'bold', padding: '0.35rem' }}>
                                Facturée
                              </span>
                            )
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB CONTENT: FACTURES */}
      {activeTab === 'factures' && (
        <div className="glass-panel animate-fade" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem' }}>Factures Émises</h3>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{factures.length} facture(s) émise(s)</span>
          </div>

          <div className="custom-table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Numéro Facture</th>
                  <th>Date Émission</th>
                  <th>Coût Pièces</th>
                  <th>Coût Main d'œuvre</th>
                  <th>Montant Total</th>
                  <th>Intervention ID</th>
                </tr>
              </thead>
              <tbody>
                {factures.length === 0 ? (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>Aucune facture émise.</td>
                  </tr>
                ) : (
                  factures.map((fac) => (
                    <tr key={fac.id}>
                      <td style={{ fontWeight: 'bold', color: 'var(--primary)' }}>{fac.numero}</td>
                      <td>{new Date(fac.dateEmission).toLocaleDateString()}</td>
                      <td>{fac.coutPieces.toFixed(2)} TND</td>
                      <td>{fac.coutMainOeuvre.toFixed(2)} TND</td>
                      <td style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-main)' }}>{fac.montantTotal.toFixed(2)} TND</td>
                      <td>Int. #{fac.interventionId}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB CONTENT: CATALOG */}
      {activeTab === 'catalog' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }} className="animate-fade">
          
          {/* Categories Section */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <List size={20} style={{ color: 'var(--primary)' }} />
                <h3 style={{ fontSize: '1.25rem' }}>Catégories d'équipements</h3>
              </div>
              <button onClick={() => setShowCategoryModal(true)} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                <Plus size={16} /> Ajouter Catégorie
              </button>
            </div>

            <div className="custom-table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Libellé</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.length === 0 ? (
                    <tr>
                      <td colSpan="2" style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--text-muted)' }}>Aucune catégorie.</td>
                    </tr>
                  ) : (
                    categories.map((cat) => (
                      <tr key={cat.id}>
                        <td style={{ fontWeight: 600 }}>{cat.libelle}</td>
                        <td>{cat.description || 'Aucune description'}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Articles Section */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Package size={20} style={{ color: 'var(--accent)' }} />
                <h3 style={{ fontSize: '1.25rem' }}>Catalogue d'Articles</h3>
              </div>
              <button onClick={() => setShowArticleModal(true)} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
                <Plus size={16} /> Ajouter Article
              </button>
            </div>

            <div className="custom-table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Nom</th>
                    <th>Référence</th>
                    <th>Marque</th>
                    <th>Date d'Achat</th>
                    <th>Garantie</th>
                    <th>Catégorie</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {articles.length === 0 ? (
                    <tr>
                      <td colSpan="7" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>Aucun article enregistré.</td>
                    </tr>
                  ) : (
                    articles.map((art) => (
                      <tr key={art.id}>
                        <td style={{ fontWeight: 600 }}>{art.nom}</td>
                        <td>{art.reference}</td>
                        <td>{art.marque}</td>
                        <td>{new Date(art.dateAchat).toLocaleDateString()}</td>
                        <td>{art.dureeGarantieMois} mois</td>
                        <td>{art.categorieLibelle}</td>
                        <td style={{ textAlign: 'right' }}>
                          <button 
                            onClick={() => handleDeleteArticle(art.id)}
                            className="btn btn-ghost" 
                            style={{ padding: '0.4rem', color: 'var(--danger)', borderRadius: '50%' }}
                            title="Supprimer"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* MODAL: CREATE INTERVENTION */}
      {showInterventionModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)'
        }}>
          <div className="glass-panel animate-slide" style={{ width: '100%', maxWidth: '450px', padding: '2rem', position: 'relative' }}>
            <button onClick={() => setShowInterventionModal(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
              <X size={24} />
            </button>

            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={22} style={{ color: 'var(--primary)' }} /> Planifier Intervention
            </h3>

            <form onSubmit={handleCreateIntervention}>
              <div className="form-group">
                <label className="form-label">Description du problème / actions à faire</label>
                <input
                  type="text"
                  placeholder="Ex: Remplacement du thermostat"
                  value={intDescription}
                  onChange={(e) => setIntDescription(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Coût Main d'œuvre (TND)</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="Ex: 50.00"
                  value={intCoutMainOeuvre}
                  onChange={(e) => setIntCoutMainOeuvre(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: '2rem' }}>
                <label className="form-label">Date de l'Intervention</label>
                <input
                  type="datetime-local"
                  value={intDate}
                  onChange={(e) => setIntDate(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowInterventionModal(false)}>
                  Annuler
                </button>
                <button type="submit" className="btn btn-primary">
                  Planifier
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CREATE CATEGORY */}
      {showCategoryModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)'
        }}>
          <div className="glass-panel animate-slide" style={{ width: '100%', maxWidth: '450px', padding: '2rem', position: 'relative' }}>
            <button onClick={() => setShowCategoryModal(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
              <X size={24} />
            </button>

            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Ajouter Catégorie</h3>

            <form onSubmit={handleCreateCategory}>
              <div className="form-group">
                <label className="form-label">Nom de la catégorie</label>
                <input
                  type="text"
                  placeholder="Ex: Chaudières à gaz"
                  value={catLibelle}
                  onChange={(e) => setCatLibelle(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: '2rem' }}>
                <label className="form-label">Description</label>
                <textarea
                  rows="3"
                  placeholder="Détails sur la catégorie..."
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                  className="form-input"
                  style={{ resize: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowCategoryModal(false)}>
                  Annuler
                </button>
                <button type="submit" className="btn btn-primary">
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CREATE ARTICLE */}
      {showArticleModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)'
        }}>
          <div className="glass-panel animate-slide" style={{ width: '100%', maxWidth: '500px', padding: '2rem', position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}>
            <button onClick={() => setShowArticleModal(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
              <X size={24} />
            </button>

            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Ajouter Article</h3>

            <form onSubmit={handleCreateArticle}>
              <div className="form-group">
                <label className="form-label">Nom de l'article</label>
                <input
                  type="text"
                  placeholder="Ex: Thermostat WiFi Connect"
                  value={artNom}
                  onChange={(e) => setArtNom(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Référence</label>
                  <input
                    type="text"
                    placeholder="Ex: TH-900XT"
                    value={artRef}
                    onChange={(e) => setArtRef(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Marque</label>
                  <input
                    type="text"
                    placeholder="Ex: AquaTherm"
                    value={artMarque}
                    onChange={(e) => setArtMarque(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <input
                  type="text"
                  placeholder="Description rapide..."
                  value={artDesc}
                  onChange={(e) => setArtDesc(e.target.value)}
                  className="form-input"
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Date d'Achat</label>
                  <input
                    type="date"
                    value={artDateAchat}
                    onChange={(e) => setArtDateAchat(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Garantie (mois)</label>
                  <input
                    type="number"
                    value={artGarantie}
                    onChange={(e) => setArtGarantie(e.target.value)}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Catégorie</label>
                <select
                  value={artCatId}
                  onChange={(e) => setArtCatId(e.target.value)}
                  className="form-input"
                  style={{ background: 'var(--bg-app)' }}
                  required
                >
                  <option value="">-- Choisir une catégorie --</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.libelle}</option>
                  ))}
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: '2rem' }}>
                <label className="form-label">Photo du produit (Optionnel)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setArtPhoto(e.target.files[0])}
                  className="form-input"
                  style={{ background: 'transparent', border: 'none', paddingLeft: 0 }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowArticleModal(false)}>
                  Annuler
                </button>
                <button type="submit" className="btn btn-primary">
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
