# 5. Déploiement

## Build

```sh
npm run build        # génère la version statique dans ./dist/
npm run preview      # vérifier le build localement avant de publier
```

## Mise en ligne

Le site est **100 % statique** : il suffit de servir le contenu de `./dist/` avec un serveur web.

⚠️ **À vérifier avant déploiement** (règle zéro-supposition) : quel serveur web sert
`/var/www/reno`, et comment y publier `dist/`.

```sh
ls /etc/nginx/sites-enabled/     # si nginx
ls /etc/apache2/sites-enabled/   # si apache
```

Ne rien supposer sur la configuration serveur tant que ce n'est pas vérifié.

## Avant la toute première mise en ligne

- Remplacer les valeurs **placeholder** restantes (licence RBQ, adresse, badges, stats, heures,
  réseaux sociaux) dans `src/config/site.ts`.
- Intégrer les **vraies photos**.
- Vérifier FR ⇄ EN et le rendu mobile (via Playwright).
