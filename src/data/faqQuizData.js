export const mythsData = {
  en: [
    {
      myth: 'Breast cancer only affects women.',
      fact: 'Men also have breast tissue and can develop breast cancer, representing roughly 1% (less than 1 in 100) of cases.',
    },
    {
      myth: 'A lump in the breast always means cancer.',
      fact: 'Most breast lumps are benign (such as cysts or fibroadenomas), though every new lump should be examined by a doctor.',
    },
    {
      myth: 'There is no need for screening if I have no symptoms.',
      fact: 'Early-stage breast cancer often has no symptoms; routine screening catches tumors earlier when treatment is most effective.',
    },
    {
      myth: 'Mammograms are dangerous because of radiation.',
      fact: 'Mammograms use a very low, tightly regulated dose of radiation and are safe and life-saving screening tools.',
    },
    {
      myth: 'Breastfeeding has no impact on breast cancer risk.',
      fact: 'Breastfeeding helps lower lifetime breast cancer risk, particularly when sustained over several months.',
    },
    {
      myth: 'Without a family history, I cannot get breast cancer.',
      fact: 'Around 70% of people diagnosed with breast cancer have no known family history of the disease.',
    },
    {
      myth: 'Surgery causes breast cancer to spread in the body.',
      fact: 'False — surgery removes the tumor and does not expose or spread cancer cells in the body.',
    },
    {
      myth: 'There is no benefit to treatment if cancer has spread.',
      fact: 'Even in advanced stages, modern targeted therapies and care can control disease, relieve symptoms, and improve quality of life.',
    },
    {
      myth: 'Wearing an underwire or tight bra causes breast cancer.',
      fact: 'There is zero scientific evidence linking any type of bra to breast cancer.',
    },
    {
      myth: 'Younger adults never get breast cancer.',
      fact: 'While risk increases with age, breast cancer can occur at younger ages — self-awareness matters at every adult age.',
    },
  ],
  fr: [
    {
      myth: 'Le cancer du sein ne touche que les femmes.',
      fact: 'Les hommes possèdent aussi du tissu mammaire et peuvent développer un cancer du sein (environ 1 % des cas).',
    },
    {
      myth: 'Une boule dans le sein signifie toujours un cancer.',
      fact: 'La majorité des grosseurs sont bénignes (kystes, fibroadénomes), mais toute nouvelle anomalie doit être évaluée par un médecin.',
    },
    {
      myth: 'Inutile de faire un dépistage sans symptôme.',
      fact: 'Le cancer du sein débutant est souvent silencieux ; le dépistage permet de le détecter avant tout symptôme.',
    },
    {
      myth: 'La mammographie est dangereuse à cause des rayons.',
      fact: 'La dose de rayons d’une mammographie est très faible, strictement contrôlée et largement compensée par le bénéfice du dépistage.',
    },
    {
      myth: 'L’allaitement n’influence pas le risque.',
      fact: 'L’allaitement contribue à réduire le risque de développer un cancer du sein.',
    },
    {
      myth: 'Sans antécédent familial, je ne risque rien.',
      fact: 'Environ 70 % des patientes atteintes d’un cancer du sein n’ont aucun antécédent familial connu.',
    },
    {
      myth: 'La chirurgie fait se propager le cancer.',
      fact: 'Faux — la chirurgie retire la tumeur et ne provoque pas la propagation de la maladie.',
    },
    {
      myth: 'Il est inutile de traiter un cancer avancé.',
      fact: 'Même aux stades avancés, les traitements actuels soulagent les symptômes, freinent l’évolution et améliorent la qualité de vie.',
    },
    {
      myth: 'Porter un soutien-gorge serré provoque le cancer du sein.',
      fact: 'Aucune étude scientifique n’établit de lien entre le port du soutien-gorge et le cancer du sein.',
    },
    {
      myth: 'Les personnes jeunes ne sont jamais touchées.',
      fact: 'Bien que le risque augmente avec l’âge, le cancer du sein peut survenir chez des adultes plus jeunes.',
    },
  ],
};

export const quizData = {
  en: [
    {
      question: 'What is breast cancer?',
      options: [
        'An abnormal, uncontrolled growth of cells in breast tissue',
        'A viral infection of the breast',
        'A fungal skin condition',
        'A temporary muscle inflammation',
      ],
      correctAnswer: 0,
      explanation:
        'Breast cancer occurs when cells in the breast tissue begin growing abnormally and can spread if not detected early.',
    },
    {
      question: 'Which of the following is a recognized warning sign of breast cancer?',
      options: [
        'Only severe, sudden pain',
        'A new lump or swelling in the breast or underarm',
        'Temporary soreness only before menstruation',
        'Bruising from a minor bump',
      ],
      correctAnswer: 1,
      explanation:
        'Common signs include a lump or swelling in the breast or underarm, skin dimpling, changes in size or shape, and unusual nipple discharge.',
    },
    {
      question: 'Does every lump in the breast mean cancer?',
      options: [
        'Yes, all lumps are malignant',
        'No — many lumps are benign, but all new lumps should be checked',
        'Only painful lumps can be cancerous',
        'Lumps in young adults never need evaluation',
      ],
      correctAnswer: 1,
      explanation:
        'Many lumps are benign (such as cysts or fibroadenomas), yet medical evaluation is the only way to confirm.',
    },
    {
      question: 'Roughly what percentage of breast cancer patients have NO family history of the disease?',
      options: ['30%', '50%', '70%', '90%'],
      correctAnswer: 2,
      explanation:
        'About 70% of breast cancer patients have no family history — which is why regular screening applies to everyone.',
    },
    {
      question: 'How often is screening mammography typically recommended for women aged 40 and above?',
      options: ['Every month', 'Every six months', 'Every two years', 'Every five years'],
      correctAnswer: 2,
      explanation:
        'Standard guidelines commonly recommend mammography every two years starting around age 40 (or individualized based on doctor advice).',
    },
    {
      question: 'How can lifestyle habits influence breast cancer risk?',
      options: [
        'Lifestyle has no effect at all',
        'Healthy weight, regular exercise, balanced diet, avoiding smoking/alcohol, and breastfeeding help lower risk',
        'Only prescription supplements prevent it',
        'Only surgery lowers risk',
      ],
      correctAnswer: 1,
      explanation:
        'While not completely preventable, regular physical activity, a balanced diet, healthy weight, limiting alcohol, and breastfeeding reduce risk.',
    },
    {
      question: 'What is the approximate survival rate when breast cancer is detected at an early stage?',
      options: ['Less than 50%', 'Around 60%', 'Around 75%', 'Exceeds 90%'],
      correctAnswer: 3,
      explanation:
        'Early detection transforms outcomes: localized, early-stage breast cancer has a survival rate exceeding 90%.',
    },
    {
      question: 'Does surgery cause breast cancer to spread through the body?',
      options: ['Yes, always', 'Yes, sometimes', 'No — this is a false myth', 'Only in later stages'],
      correctAnswer: 2,
      explanation:
        'Surgery safely removes the tumor and does not cause cancer to spread.',
    },
    {
      question: 'Can breast cancer return after initial treatment and recovery?',
      options: [
        'No, never',
        'Yes, recurrence can happen in some cases, so regular follow-ups are essential',
        'Only if radiation was skipped',
        'Only in male patients',
      ],
      correctAnswer: 1,
      explanation:
        'Recurrence is possible in some cases, which is why ongoing medical follow-ups and periodic checkups remain vital.',
    },
    {
      question: 'What should you do if you notice a persistent lump or breast change?',
      options: [
        'Wait several months to see if it disappears',
        'Schedule a medical evaluation promptly without delay',
        'Ignore it if it does not hurt',
        'Only re-check once a year',
      ],
      correctAnswer: 1,
      explanation:
        'Never ignore a new or persistent breast change, even if painless. Prompt evaluation saves lives.',
    },
  ],
  fr: [
    {
      question: 'Qu’est-ce que le cancer du sein ?',
      options: [
        'Une croissance anormale et incontrôlée de cellules du tissu mammaire',
        'Une infection virale du sein',
        'Une mycose cutanée',
        'Une inflammation musculaire passagère',
      ],
      correctAnswer: 0,
      explanation:
        'Le cancer du sein correspond à une multiplication anormale de cellules dans le tissu mammaire.',
    },
    {
      question: 'Quel signe fait partie des symptômes d’alerte reconnus ?',
      options: [
        'Uniquement une douleur aiguë brutale',
        'Une grosseur ou un gonflement dans le sein ou sous l’aisselle',
        'Une tension cyclique légère avant les règles',
        'Une ecchymose après un choc léger',
      ],
      correctAnswer: 1,
      explanation:
        'Une grosseur mammaire ou axillaire, une modification de forme, un capiton ou un écoulement inhabituel doivent être évalués.',
    },
    {
      question: 'Toute boule dans le sein est-elle cancéreuse ?',
      options: [
        'Oui, toutes les boules sont malignes',
        'Non — beaucoup sont bénignes, mais toute nouvelle boule doit être examinée',
        'Seules les boules douloureuses sont cancéreuses',
        'Chez les jeunes, aucun contrôle n’est utile',
      ],
      correctAnswer: 1,
      explanation:
        'De nombreuses grosseurs sont bénignes (kystes, fibroadénomes), mais seul un examen médical permet de le confirmer.',
    },
    {
      question: 'Environ quel pourcentage de patientes n’ont AUCUN antécédent familial ?',
      options: ['30 %', '50 %', '70 %', '90 %'],
      correctAnswer: 2,
      explanation:
        'Près de 70 % des cas surviennent sans antécédent familial connu.',
    },
    {
      question: 'À quelle fréquence recommande-t-on généralement la mammographie à partir de 40 ans ?',
      options: ['Tous les mois', 'Tous les 6 mois', 'Tous les deux ans', 'Tous les cinq ans'],
      correctAnswer: 2,
      explanation:
        'Une mammographie de dépistage tous les deux ans dès 40 ans (ou selon l’avis médical) favorise une détection précoce.',
    },
    {
      question: 'Comment les habitudes de vie influencent-elles le risque ?',
      options: [
        'Elles n’ont aucun effet',
        'Activité physique, alimentation équilibrée, poids sain, absence de tabac/alcool et allaitement réduisent le risque',
        'Seuls des compléments alimentaires préviennent le cancer',
        'Seule la chirurgie réduit le risque',
      ],
      correctAnswer: 1,
      explanation:
        'Un mode de vie sain et l’allaitement contribuent à diminuer le risque global.',
    },
    {
      question: 'Quel est le taux de survie lorsque le cancer du sein est détecté à un stade précoce ?',
      options: ['Moins de 50 %', 'Environ 60 %', 'Environ 75 %', 'Plus de 90 %'],
      correctAnswer: 3,
      explanation:
        'Détecté tôt, le cancer du sein présente un taux de survie supérieur à 90 %.',
    },
    {
      question: 'La chirurgie provoque-t-elle la propagation du cancer ?',
      options: ['Oui, toujours', 'Oui, parfois', 'Non — c’est un mythe faux', 'Uniquement au stade tardif'],
      correctAnswer: 2,
      explanation:
        'La chirurgie permet d’ôter la tumeur et ne provoque pas la dissémination des cellules.',
    },
    {
      question: 'Une récidive est-elle possible après un premier traitement ?',
      options: [
        'Non, jamais',
        'Oui, parfois — d’où l’importance d’un suivi médical régulier',
        'Uniquement sans radiothérapie',
        'Uniquement chez l’homme',
      ],
      correctAnswer: 1,
      explanation:
        'Un suivi périodique après traitement est indispensable pour surveiller toute éventuelle récidive.',
    },
    {
      question: 'Que faire si vous remarquez une boule ou un changement persistant ?',
      options: [
        'Attendre plusieurs mois pour voir s’il disparaît',
        'Consulter un professionnel de santé sans tarder',
        'L’ignorer s’il est indolore',
        'Attendre le contrôle de l’année suivante',
      ],
      correctAnswer: 1,
      explanation:
        'Consulter rapidement devant tout changement persistant — même indolore — permet d’agir au plus tôt.',
    },
  ],
};
