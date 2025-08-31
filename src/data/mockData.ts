export interface Client {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  dateCreation: string;
  statut: 'Nouveau' | 'En cours' | 'Terminé';
  typeAffaire: string;
}

export interface DossierClient {
  id: string;
  clientId: string;
  titre: string;
  description: string;
  dateCreation: string;
  dateMiseAJour: string;
  statut: 'Nouveau' | 'En cours' | 'En attente' | 'Terminé';
  documents: number;
  progression: number;
  priorite: 'Faible' | 'Moyenne' | 'Élevée';
}

export interface Statistique {
  mois: string;
  nouveauxClients: number;
  dossiersClos: number;
  chiffreAffaires: number;
}

export interface TachePlanifiee {
  id: string;
  titre: string;
  dateEcheance: string;
  priorite: 'Faible' | 'Moyenne' | 'Élevée';
  statut: 'À faire' | 'En cours' | 'Terminé';
  clientLie?: string;
}

export interface DocumentRecent {
  id: string;
  titre: string;
  type: 'Contrat' | 'Note' | 'Lettre' | 'Facture';
  dateModification: string;
  clientId: string;
}

export interface Message {
  id: string;
  expediteur: string;
  sujet: string;
  apercu: string;
  dateReception: string;
  lu: boolean;
}

// Mock data
export const clientsRecents: Client[] = [
  {
    id: 'c1',
    nom: 'Dupont',
    prenom: 'Marie',
    email: 'marie.dupont@email.fr',
    telephone: '06 12 34 56 78',
    dateCreation: '2025-08-15',
    statut: 'En cours',
    typeAffaire: 'Droit de la famille'
  },
  {
    id: 'c2',
    nom: 'Martin',
    prenom: 'Thomas',
    email: 'thomas.martin@email.fr',
    telephone: '06 23 45 67 89',
    dateCreation: '2025-08-20',
    statut: 'Nouveau',
    typeAffaire: 'Droit immobilier'
  },
  {
    id: 'c3',
    nom: 'Lefebvre',
    prenom: 'Sophie',
    email: 'sophie.lefebvre@email.fr',
    telephone: '06 34 56 78 90',
    dateCreation: '2025-08-10',
    statut: 'En cours',
    typeAffaire: 'Droit du travail'
  },
  {
    id: 'c4',
    nom: 'Bernard',
    prenom: 'Pierre',
    email: 'pierre.bernard@email.fr',
    telephone: '06 45 67 89 01',
    dateCreation: '2025-08-25',
    statut: 'Terminé',
    typeAffaire: 'Droit commercial'
  },
  {
    id: 'c5',
    nom: 'Petit',
    prenom: 'Julie',
    email: 'julie.petit@email.fr',
    telephone: '06 56 78 90 12',
    dateCreation: '2025-08-18',
    statut: 'Nouveau',
    typeAffaire: 'Propriété intellectuelle'
  }
];

export const dossiersRecents: DossierClient[] = [
  {
    id: 'd1',
    clientId: 'c1',
    titre: 'Procédure de divorce',
    description: 'Divorce par consentement mutuel',
    dateCreation: '2025-08-15',
    dateMiseAJour: '2025-08-30',
    statut: 'En cours',
    documents: 8,
    progression: 65,
    priorite: 'Élevée'
  },
  {
    id: 'd2',
    clientId: 'c2',
    titre: 'Achat immobilier',
    description: 'Acquisition d\'un appartement à Paris',
    dateCreation: '2025-08-20',
    dateMiseAJour: '2025-08-29',
    statut: 'Nouveau',
    documents: 4,
    progression: 25,
    priorite: 'Moyenne'
  },
  {
    id: 'd3',
    clientId: 'c3',
    titre: 'Litige avec employeur',
    description: 'Rupture abusive de contrat',
    dateCreation: '2025-08-10',
    dateMiseAJour: '2025-08-28',
    statut: 'En attente',
    documents: 12,
    progression: 40,
    priorite: 'Élevée'
  },
  {
    id: 'd4',
    clientId: 'c4',
    titre: 'Création SAS',
    description: 'Rédaction des statuts et formalités',
    dateCreation: '2025-07-25',
    dateMiseAJour: '2025-08-25',
    statut: 'Terminé',
    documents: 15,
    progression: 100,
    priorite: 'Moyenne'
  },
  {
    id: 'd5',
    clientId: 'c5',
    titre: 'Dépôt de marque',
    description: 'Dépôt et protection de marque',
    dateCreation: '2025-08-18',
    dateMiseAJour: '2025-08-27',
    statut: 'Nouveau',
    documents: 6,
    progression: 15,
    priorite: 'Faible'
  }
];

export const statistiquesMensuelles: Statistique[] = [
  { mois: 'Mars', nouveauxClients: 8, dossiersClos: 6, chiffreAffaires: 15600 },
  { mois: 'Avril', nouveauxClients: 12, dossiersClos: 9, chiffreAffaires: 22400 },
  { mois: 'Mai', nouveauxClients: 9, dossiersClos: 7, chiffreAffaires: 18200 },
  { mois: 'Juin', nouveauxClients: 15, dossiersClos: 12, chiffreAffaires: 28900 },
  { mois: 'Juillet', nouveauxClients: 11, dossiersClos: 8, chiffreAffaires: 19500 },
  { mois: 'Août', nouveauxClients: 14, dossiersClos: 10, chiffreAffaires: 26300 }
];

export const tachesPlanifiees: TachePlanifiee[] = [
  {
    id: 't1',
    titre: 'Rendez-vous client Dupont',
    dateEcheance: '2025-09-02T14:00:00',
    priorite: 'Élevée',
    statut: 'À faire',
    clientLie: 'Marie Dupont'
  },
  {
    id: 't2',
    titre: 'Rédaction contrat Martin',
    dateEcheance: '2025-09-04T10:00:00',
    priorite: 'Moyenne',
    statut: 'En cours',
    clientLie: 'Thomas Martin'
  },
  {
    id: 't3',
    titre: 'Préparation audience Lefebvre',
    dateEcheance: '2025-09-05T09:00:00',
    priorite: 'Élevée',
    statut: 'À faire',
    clientLie: 'Sophie Lefebvre'
  },
  {
    id: 't4',
    titre: 'Finalisation statuts Bernard SAS',
    dateEcheance: '2025-09-01T16:00:00',
    priorite: 'Faible',
    statut: 'Terminé',
    clientLie: 'Pierre Bernard'
  },
  {
    id: 't5',
    titre: 'Recherche antériorité marque Petit',
    dateEcheance: '2025-09-03T11:00:00',
    priorite: 'Moyenne',
    statut: 'En cours',
    clientLie: 'Julie Petit'
  }
];

export const documentsRecents: DocumentRecent[] = [
  {
    id: 'doc1',
    titre: 'Convention de divorce Dupont',
    type: 'Contrat',
    dateModification: '2025-08-30T15:23:00',
    clientId: 'c1'
  },
  {
    id: 'doc2',
    titre: 'Compromis de vente Martin',
    type: 'Contrat',
    dateModification: '2025-08-29T10:15:00',
    clientId: 'c2'
  },
  {
    id: 'doc3',
    titre: 'Note de consultation Lefebvre',
    type: 'Note',
    dateModification: '2025-08-28T16:45:00',
    clientId: 'c3'
  },
  {
    id: 'doc4',
    titre: 'Facture Bernard SAS',
    type: 'Facture',
    dateModification: '2025-08-27T14:20:00',
    clientId: 'c4'
  },
  {
    id: 'doc5',
    titre: 'Lettre INPI dossier Petit',
    type: 'Lettre',
    dateModification: '2025-08-26T11:30:00',
    clientId: 'c5'
  }
];

export const messagesRecents: Message[] = [
  {
    id: 'm1',
    expediteur: 'Marie Dupont',
    sujet: 'Documents complémentaires',
    apercu: 'Bonjour Maître, veuillez trouver ci-joint les documents que vous m\'avez demandés concernant...',
    dateReception: '2025-08-31T09:45:00',
    lu: false
  },
  {
    id: 'm2',
    expediteur: 'Thomas Martin',
    sujet: 'Question sur le compromis',
    apercu: 'J\'aurais besoin d\'une précision concernant la clause suspensive mentionnée dans...',
    dateReception: '2025-08-30T16:20:00',
    lu: true
  },
  {
    id: 'm3',
    expediteur: 'Sophie Lefebvre',
    sujet: 'Préparation audience',
    apercu: 'En vue de l\'audience prévue la semaine prochaine, pourriez-vous me confirmer...',
    dateReception: '2025-08-31T08:15:00',
    lu: false
  },
  {
    id: 'm4',
    expediteur: 'Cabinet Notarial Dubois',
    sujet: 'Dossier Bernard',
    apercu: 'Suite à notre entretien téléphonique, je vous confirme que les actes sont prêts pour...',
    dateReception: '2025-08-29T14:50:00',
    lu: true
  },
  {
    id: 'm5',
    expediteur: 'INPI',
    sujet: 'Notification dossier Petit',
    apercu: 'Nous accusons réception de votre demande de dépôt de marque et vous informons que...',
    dateReception: '2025-08-30T10:30:00',
    lu: true
  }
];

export const performanceData = {
  tauxReussite: 87,
  tauxSatisfaction: 92,
  dossiersMensuels: 28,
  delaiMoyenTraitement: 18 // jours
};

export const repartitionTypeAffaires = [
  { name: 'Droit de la famille', value: 35 },
  { name: 'Droit immobilier', value: 25 },
  { name: 'Droit du travail', value: 15 },
  { name: 'Droit commercial', value: 15 },
  { name: 'Propriété intellectuelle', value: 10 }
];
