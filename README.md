# Matar Corporation — Site vitrine (statique)

Site web statique de **Matar Corporation**, prêt pour **GitHub Pages**.
Aucune dépendance, aucun build : HTML + CSS + JS purs.

## Structure

```
├── index.html          # Accueil (hero, chiffres clés, services, CTA)
├── services.html       # Détail des 6 domaines d'expertise
├── a-propos.html       # Histoire, mission, vision, valeurs, méthode
├── contact.html        # Coordonnées + formulaire + carte OpenStreetMap
├── CNAME               # Domaine personnalisé : matarcorp.com
├── .nojekyll           # Désactive le traitement Jekyll
├── robots.txt / sitemap.xml
└── assets/
    ├── css/style.css   # Design responsive (mobile-first)
    ├── js/main.js      # Menu mobile, animations, compteurs, formulaire
    └── img/            # Logo + visuels (hero, à propos)
```

## Déploiement sur GitHub Pages

1. Créer un dépôt sur GitHub (ex. `matarcorp-site`).
2. Pousser le contenu de ce dossier à la racine du dépôt :

   ```bash
   git init
   git add .
   git commit -m "Site vitrine Matar Corporation"
   git branch -M main
   git remote add origin https://github.com/<votre-compte>/<depot>.git
   git push -u origin main
   ```

3. Dans **Settings → Pages** : Source = `Deploy from a branch`, branche `main`, dossier `/ (root)`.
4. Le fichier `CNAME` configure automatiquement le domaine personnalisé
   `matarcorp.com` (vérifiable dans Settings → Pages → Custom domain).
5. Cocher **Enforce HTTPS** une fois le certificat généré.

### DNS à configurer chez OVH (zone DNS du domaine)

| Type | Nom | Valeur |
|------|-----|--------|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `<votre-compte>.github.io` |

⚠️ **Ne pas toucher aux enregistrements MX** (messagerie OVH).

## Prévisualisation locale

```bash
python3 -m http.server 8080
# puis ouvrir http://localhost:8080
```

## Formulaire de contact

Le formulaire fonctionne en 100 % statique : il ouvre le logiciel de
messagerie du visiteur avec un message pré-rempli vers `matar@matarcorp.com`.

Pour recevoir les messages directement par e-mail sans client local, créez un
compte gratuit sur [Formspree](https://formspree.io) puis, dans
`contact.html`, remplacez `id="contact-form"` par
`action="https://formspree.io/f/<votre-id>" method="POST"` et retirez le
gestionnaire `submit` dans `assets/js/main.js`.
