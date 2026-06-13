const BASE_URL = 'https://localhost:7275/api';

const getHeaders = (isMultipart = false) => {
  const headers = {};
  if (!isMultipart) {
    headers['Content-Type'] = 'application/json';
  }
  const token = localStorage.getItem('token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

const handleResponse = async (response) => {
  if (!response.ok) {
    let errorMessage = 'Something went wrong';
    try {
      const errorData = await response.json();
      if (typeof errorData === 'string') {
        errorMessage = errorData;
      } else if (errorData.message) {
        errorMessage = errorData.message;
      } else if (errorData.errors) {
        // Validation errors from ASP.NET
        errorMessage = Object.values(errorData.errors).flat().join(', ');
      } else {
        errorMessage = JSON.stringify(errorData);
      }
    } catch (e) {
      try {
        errorMessage = await response.text();
      } catch (textErr) {
        // Fallback
      }
    }
    throw new Error(errorMessage || `Error ${response.status}: ${response.statusText}`);
  }
  
  if (response.status === 204) {
    return null;
  }
  
  return response.json();
};

export const api = {
  // Authentication
  auth: {
    login: async (email, password) => {
      const res = await fetch(`${BASE_URL}/Auth/token`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ email, password })
      });
      const data = await handleResponse(res);
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify({
          username: data.username,
          email: data.email,
          roles: data.roles
        }));
      }
      return data;
    },
    register: async (firstName, lastName, username, email, password) => {
      const res = await fetch(`${BASE_URL}/Auth/register`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ firstName, lastName, username, email, password })
      });
      return handleResponse(res);
    },
    logout: () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
    getCurrentUser: () => {
      const userStr = localStorage.getItem('user');
      return userStr ? JSON.parse(userStr) : null;
    },
    isAuthenticated: () => {
      return !!localStorage.getItem('token');
    },
    isAdmin: () => {
      const user = api.auth.getCurrentUser();
      return user && user.roles && user.roles.includes('Admin');
    }
  },

  // Articles
  articles: {
    getAll: async () => {
      const res = await fetch(`${BASE_URL}/Article`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    getById: async (id) => {
      const res = await fetch(`${BASE_URL}/Article/${id}`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    create: async (formData) => {
      const res = await fetch(`${BASE_URL}/Article`, {
        method: 'POST',
        headers: getHeaders(true), // multipart/form-data
        body: formData
      });
      return handleResponse(res);
    },
    update: async (id, formData) => {
      const res = await fetch(`${BASE_URL}/Article/${id}`, {
        method: 'PUT',
        headers: getHeaders(true), // multipart/form-data
        body: formData
      });
      return handleResponse(res);
    },
    delete: async (id) => {
      const res = await fetch(`${BASE_URL}/Article/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
      });
      return handleResponse(res);
    }
  },

  // Categories
  categories: {
    getAll: async () => {
      const res = await fetch(`${BASE_URL}/Categorie`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    getById: async (id) => {
      const res = await fetch(`${BASE_URL}/Categorie/${id}`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    create: async (libelle, description = '') => {
      const res = await fetch(`${BASE_URL}/Categorie`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ libelle, description })
      });
      return handleResponse(res);
    },
    update: async (id, libelle, description = '') => {
      const res = await fetch(`${BASE_URL}/Categorie/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({ id, libelle, description })
      });
      return handleResponse(res);
    },
    delete: async (id) => {
      const res = await fetch(`${BASE_URL}/Categorie/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
      });
      return handleResponse(res);
    }
  },

  // Reclamations
  reclamations: {
    getAll: async () => {
      const res = await fetch(`${BASE_URL}/Reclamation`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    getById: async (id) => {
      const res = await fetch(`${BASE_URL}/Reclamation/${id}`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    getMyReclamations: async () => {
      const res = await fetch(`${BASE_URL}/Reclamation/my-reclamations`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    create: async (description, articleId, priorite = 'NORMALE') => {
      const res = await fetch(`${BASE_URL}/Reclamation`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ description, articleId, priorite })
      });
      return handleResponse(res);
    },
    updateStatus: async (id, statusInt) => {
      const res = await fetch(`${BASE_URL}/Reclamation/${id}/statut`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({ statut: statusInt })
      });
      return handleResponse(res);
    },
    delete: async (id) => {
      const res = await fetch(`${BASE_URL}/Reclamation/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
      });
      return handleResponse(res);
    }
  },

  // Interventions
  interventions: {
    getAll: async () => {
      const res = await fetch(`${BASE_URL}/Intervention`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    getById: async (id) => {
      const res = await fetch(`${BASE_URL}/Intervention/${id}`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    create: async (description, coutMainOeuvre, dateIntervention, reclamationId) => {
      const res = await fetch(`${BASE_URL}/Intervention`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ description, coutMainOeuvre, dateIntervention, reclamationId })
      });
      return handleResponse(res);
    },
    update: async (id, description, statutInt, coutMainOeuvre) => {
      const res = await fetch(`${BASE_URL}/Intervention/${id}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({ id, description, statut: statutInt, coutMainOeuvre })
      });
      return handleResponse(res);
    },
    delete: async (id) => {
      const res = await fetch(`${BASE_URL}/Intervention/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
      });
      return handleResponse(res);
    }
  },

  // Factures
  factures: {
    getAll: async () => {
      const res = await fetch(`${BASE_URL}/Facture`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    getById: async (id) => {
      const res = await fetch(`${BASE_URL}/Facture/${id}`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    getByInterventionId: async (interventionId) => {
      const res = await fetch(`${BASE_URL}/Facture/intervention/${interventionId}`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    },
    generer: async (interventionId) => {
      const res = await fetch(`${BASE_URL}/Facture/generer/${interventionId}`, {
        method: 'POST',
        headers: getHeaders()
      });
      return handleResponse(res);
    }
  },

  // n8n Chatbot Integration
  chatbot: {
    sendMessage: async (message, userContext = {}) => {
      try {
        const response = await fetch('http://localhost:5678/webhook/sav-chatbot', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            message,
            user: api.auth.getCurrentUser(),
            context: userContext,
            timestamp: new Date().toISOString()
          })
        });
        
        if (!response.ok) {
          throw new Error('n8n error');
        }
        
        return await response.json();
      } catch (err) {
        // Fallback to intelligent local rules querying DB directly in client side
        return new Promise(async (resolve) => {
          const msgLower = message.toLowerCase();
          let reply = "Mar7ba bik! Ena el assistant virtuel mte3 AquaTherm. Kifech najem n3awnek lyoum?";
          let actions = ["Mes articles", "Mes réclamations", "Faire une réclamation"];

          try {
            // Try to fetch real data from the DB to make the bot dynamic
            const articles = await api.articles.getAll().catch(() => []);
            const reclamations = await api.reclamations.getMyReclamations().catch(() => []);

            if (msgLower.includes('nombre') && (msgLower.includes('article') || msgLower.includes('produit'))) {
              const count = articles.length;
              reply = `3adna exactement ${count} article(s) enregistré(s) fel base de données.`;
              actions = ["Tchouf mes articles", "Faire une réclamation"];
            } else if (msgLower.includes('nombre') && (msgLower.includes('reclamation') || msgLower.includes('chkwa'))) {
              const count = reclamations.length;
              reply = `3andek ${count} réclamation(s) active(s) fi space mte3ek.`;
              actions = ["Tchouf mes réclamations"];
            } else if (msgLower.includes('reclamation') || msgLower.includes('chkwa') || msgLower.includes('plaint')) {
              if (reclamations.length > 0) {
                const list = reclamations.map(r => `- ${r.articleNom || 'Équipement'}: ${r.description} (${r.statut === 0 ? 'En attente' : r.statut === 1 ? 'En cours' : r.statut === 2 ? 'Résolue' : 'Rejetée'})`).join('\n');
                reply = `3andek ${reclamations.length} réclamation(s):\n${list}\n\nT7eb ta3mel réclamation jdida?`;
              } else {
                reply = "Ma 3andek 7atta réclamation tawa. T7eb t7el réclamation jdida?";
              }
              actions = ["Ta3mel réclamation jdida", "Tchouf mes articles"];
            } else if (msgLower.includes('article') || msgLower.includes('produit') || msgLower.includes('panne') || msgLower.includes('mouchkel')) {
              if (articles.length > 0) {
                const list = articles.map(a => `- ${a.nom} (${a.estSousGarantie ? 'Sous garantie' : 'Garantie expirée'})`).join('\n');
                reply = `El catalogue fih ${articles.length} article(s):\n${list}\n\nT7eb ta3mel réclamation direct 3la we7ed menhom?`;
              } else {
                reply = "Ma famma 7atta article fel catalogue tawa.";
              }
              actions = ["Faire une réclamation"];
            } else if (msgLower.includes('garantie') || msgLower.includes('valide')) {
              const sousGarantie = articles.filter(a => a.estSousGarantie).map(a => a.nom).join(', ');
              if (sousGarantie) {
                reply = `Les articles sous garantie tawa huma: ${sousGarantie}. El garantie techmel kol chay (pièces et main-d'œuvre).`;
              } else {
                reply = "Ma 3andna 7atta article sous garantie tawa.";
              }
              actions = ["Tchouf mes articles"];
            } else if (msgLower.includes('bonjour') || msgLower.includes('salam') || msgLower.includes('ahla') || msgLower.includes('hi') || msgLower.includes('hello')) {
              const user = api.auth.getCurrentUser();
              reply = `Ahla bik ${user ? user.username : ''}! Ena el chatbot mte3 AquaTherm Service Après-Vente. Kifech najem n3awnek lyoum?`;
              actions = ["Mes réclamations", "Mes articles", "Faire une réclamation"];
            } else {
              reply = "Fhemtik. Najem nsa3dek fi ay 7aja t5os el pannes, el garantie, wala el historique mte3 el réclamations. Chnoua t7eb ta3mel exactly?";
            }
          } catch (dbErr) {
            // Fallback rules if api fails (e.g. backend offline)
            if (msgLower.includes('reclamation') || msgLower.includes('chkwa') || msgLower.includes('plaint')) {
              reply = "Najem n3awnek tchouf les réclamations mte3ek wala ta3mel réclamation jdida. (El backend thaharli offline tawa).";
            } else if (msgLower.includes('article') || msgLower.includes('produit') || msgLower.includes('panne')) {
              reply = "Tnajem tchouf el liste mte3 el articles mte3ek men el dashboard w ta3mel réclamation direct 3la el article el panne.";
            }
          }

          setTimeout(() => {
            resolve({
              reply,
              actions,
              isMock: true
            });
          }, 600);
        });
      }
    }
  }
};
