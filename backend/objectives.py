OBJECTIVES = {
    "general": {
        "label_en": "General Improvement",
        "label_fr": "Amélioration générale",
        "description_en": "Get a well-rounded profile review and overall score",
        "description_fr": "Obtenez une évaluation complète de votre profil",
        "prompt_context": "Provide a balanced evaluation of this LinkedIn profile.",
        "weights": {
            "headline": 0.18,
            "about": 0.18,
            "experience": 0.20,
            "education": 0.12,
            "skills": 0.12,
            "projects": 0.08,
            "certifications": 0.07,
            "contact": 0.05,
        }
    },
    "get_a_job": {
        "label_en": "Get a Job",
        "label_fr": "Obtenir un emploi",
        "description_en": "Optimize your profile for recruiters and hiring managers",
        "description_fr": "Optimisez votre profil pour les recruteurs",
        "prompt_context": "Evaluate this profile for job-seeking purposes. Prioritize professional experience relevance, education alignment, skills completeness, and career narrative. Critically assess missing keywords and ATS-friendliness. Headline and about should clearly state role expertise.",
        "weights": {
            "headline": 0.15,
            "about": 0.15,
            "experience": 0.25,
            "education": 0.15,
            "skills": 0.15,
            "projects": 0.07,
            "certifications": 0.05,
            "contact": 0.03,
        }
    },
    "attract_clients": {
        "label_en": "Attract Clients",
        "label_fr": "Attirer des clients",
        "description_en": "Position yourself as an expert to win client projects",
        "description_fr": "Positionnez-vous en expert pour gagner des projets clients",
        "prompt_context": "Evaluate this profile for client acquisition. Prioritize trust signals: about section storytelling, headline authority, project results, and testimonials. Look for social proof indicators and expertise demonstration rather than employment history.",
        "weights": {
            "headline": 0.20,
            "about": 0.25,
            "experience": 0.18,
            "education": 0.05,
            "skills": 0.14,
            "projects": 0.10,
            "certifications": 0.05,
            "contact": 0.03,
        }
    },
    "grow_network": {
        "label_en": "Grow Network",
        "label_fr": "Développer son réseau",
        "description_en": "Expand your professional network and engage your industry",
        "description_fr": "Développez votre réseau professionnel",
        "prompt_context": "Evaluate this profile for networking and community-building. Prioritize engagement signals: about section personality, headline approachability, content-sharing readiness. Check if the profile invites connection and conversation rather than just listing credentials.",
        "weights": {
            "headline": 0.22,
            "about": 0.25,
            "experience": 0.12,
            "education": 0.05,
            "skills": 0.12,
            "projects": 0.10,
            "certifications": 0.07,
            "contact": 0.07,
        }
    },
    "optimize_seo": {
        "label_en": "Optimize SEO Visibility",
        "label_fr": "Optimiser la visibilité SEO",
        "description_en": "Rank higher in LinkedIn and Google search results",
        "description_fr": "Apparaissez plus haut dans les résultats de recherche",
        "prompt_context": "Evaluate this profile for search engine discoverability. Prioritize keyword optimization: headline keyword density, about section keyword richness, skills section completeness, and content keyword alignment. Check if the profile uses industry-standard terminology that recruiters and search algorithms look for.",
        "weights": {
            "headline": 0.22,
            "about": 0.20,
            "experience": 0.18,
            "education": 0.05,
            "skills": 0.20,
            "projects": 0.07,
            "certifications": 0.05,
            "contact": 0.03,
        }
    },
}

DEFAULT_OBJECTIVE = "general"
