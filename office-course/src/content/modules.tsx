export interface Lesson {
  id: string
  title: string
  content: string
  exercises?: Exercise[]
}

export interface Exercise {
  id: string
  title: string
  description: string
}

export interface Module {
  id: string
  title: string
  description: string
  lessons: Lesson[]
}

export const officeModules: Module[] = [
  {
    id: 'fundamentals',
    title: 'Computer Fundamentals',
    description: "Maîtrisez les bases de l'informatique : hardware, software, systèmes d'exploitation et sécurité.",
    lessons: [
      {
        id: 'f1',
        title: 'Introduction aux ordinateurs',
        content: "Les ordinateurs sont devenus un outil essentiel dans presque tous les aspects de notre vie moderne. Cette section couvre les composants de base d'un système informatique.",
        exercises: [
          {
            id: 'f1-ex1',
            title: 'Identifier les composants matériels',
            description: 'Nommez les 5 composants principaux d\'un ordinateur et leur fonction.'
          }
        ]
      },
      {
        id: 'f2',
        title: 'Systèmes d\'exploitation',
        content: "Windows, macOS et Linux sont les principaux systèmes d'exploitation. Apprenez leurs différences, leurs forces et quand utiliser chacun.",
        exercises: [
          {
            id: 'f2-ex1',
            title: 'Comparer les systèmes d\'exploitation',
            description: "Listez 3 différences majeures entre Windows et macOS."
          }
        ]
      },
      {
        id: 'f3',
        title: 'Gestion de fichiers',
        content: "Apprenez à organiser, renommer, déplacer et supprimer des fichiers efficacement using l'explorateur de fichiers ou le terminal.",
        exercises: [
          {
            id: 'f3-ex1',
            title: 'Organiser des fichiers',
            description: "Créez un système de dossiers pour documents, images et vidéos."
          }
        ]
      }
    ]
  },
  {
    id: 'word',
    title: 'Microsoft Word',
    description: "De la création de documents basiques aux rapports professionnels complexes, maîtrisez Word pour tous vos besoins.",
    lessons: [
      {
        id: 'w1',
        title: 'Interface et mise en page',
        content: "Explorez l'interface Word, les rubans, les vues et les paramètres de mise en page de base.",
        exercises: [
          {
            id: 'w1-ex1',
            title: 'Personnaliser l\'interface',
            description: "Changez la vue de lecture et ajustez les marges."
          }
        ]
      },
      {
        id: 'w2',
        title: 'Mise en forme de texte',
        content: "Police, taille, couleur, mise en gras, italique, soulignement et alignement. Les bases de la mise en forme.",
        exercises: [
          {
            id: 'w2-ex1',
            title: 'Créer un en-tête formaté',
            description: "Appliquez différents styles de police et d'alignement à un paragraphe."
          }
        ]
      },
      {
        id: 'w3',
        title: 'Styles et modèles',
        content: "Utilisez les styles pour une mise en forme cohérente et les modèles pour démarrer rapidement des documents professionnels.",
        exercises: [
          {
            id: 'w3-ex1',
            title: 'Créer un style personnalisé',
            description: "Définissez un nouveau style de paragraphe et appliquez-le."
          }
        ]
      }
    ]
  },
  {
    id: 'excel',
    title: 'Microsoft Excel',
    description: "De la manipulation de données de base à l'analyse avancée, Excel est l'outil incontournable de la productivité.",
    lessons: [
      {
        id: 'e1',
        title: 'Bases du classeur',
        content: "Créez un classeur, saisissez des données, comprenez les lignes, colonnes et cellules, et enregistrez votre travail.",
        exercises: [
          {
            id: 'e1-ex1',
            title: 'Créer un budget mensuel',
            description: "Saisissez des revenus et des dépenses dans une feuille de calcul."
          }
        ]
      },
      {
        id: 'e2',
        title: 'Formules et fonctions',
        content: "Apprenez les formules de base (SOMME, MOYENNE) et les fonctions avancées pour l'analyse de données.",
        exercises: [
          {
            id: 'e2-ex1',
            title: 'Calculer les totaux et la moyenne',
            description: "Utilisez SOMME et MOYENNE sur une plage de cellules."
          }
        ]
      },
      {
        id: 'e3',
        title: 'Mise en forme conditionnelle',
        content: "Mettez en valeur les tendances et les motifs de vos données avec la mise en forme conditionnelle.",
        exercises: [
          {
            id: 'e3-ex1',
            title: 'Surligner les valeurs supérieures',
            description: "Appliquez une règle de mise en forme pour mettre en valeur les 10 % supérieurs."
          }
        ]
      }
    ]
  },
  {
    id: 'powerpoint',
    title: 'Microsoft PowerPoint',
    description: "Créez des présentations captivantes avec des diapositives, des transitions et des effets multimédias.",
    lessons: [
      {
        id: 'p1',
        title: 'Créer une présentation',
        content: "Sélectionnez un modèle, ajoutez des diapositives et comprenez la structure de base.",
        exercises: [
          {
            id: 'p1-ex1',
            title: 'Créer votre première diapositive',
            description: "Ajoutez un titre et un texte à une nouvelle présentation."
          }
        ]
      },
      {
        id: 'p2',
        title: 'Transitions et animations',
        content: "Ajoutez des transitions entre les diapositives et des animations aux éléments individuels.",
        exercises: [
          {
            id: 'p2-ex1',
            title: 'Ajouter des transitions',
            description: "Appliquez une transition de fondu entre deux diapositives."
          }
        ]
      },
      {
        id: 'p3',
        title: 'Diapositives maître',
        content: "Utilisez les maquettes de diapositives pour une mise en forme cohérente dans toute la présentation.",
        exercises: [
          {
            id: 'p3-ex1',
            title: 'Personnaliser la maquette',
            description: "Modifiez le titre de la maquette et la police de couleur."
          }
        ]
      }
    ]
  },
  {
    id: 'access',
    title: 'Microsoft Access',
    description: "Concevez et gérez des bases de données relationnelles avec Access pour stocker et récupérer des informations.",
    lessons: [
      {
        id: 'a1',
        title: 'Introduction aux bases de données',
        content: "Comprenez les concepts de base : tables, requêtes, formulaires et rapports.",
        exercises: [
          {
            id: 'a1-ex1',
            title: 'Identifier les composants d\'un ordinateur et leur fonction',
            description: 'Nommez les 4 objets principaux d\'une base Access.'
          }
        ]
      },
      {
        id: 'a2',
        title: 'Créer des tables',
        content: "Créez des tables, définissez des champs et établissez des clés primaires.",
        exercises: [
          {
            id: 'a2-ex1',
            title: 'Créer une table de clients',
            description: "Définissez des champs pour l'ID, le nom et l'email."
          }
        ]
      },
      {
        id: 'a3',
        title: 'Requêtes et formulaires',
        content: "Construisez des requêtes pour extraire des données et des formulaires pour la saisie.",
        exercises: [
          {
            id: 'a3-ex1',
            title: 'Créer une requête de recherche',
            description: "Filtrez les clients par ville ou région."
          }
        ]
      }
    ]
  }
]