# Sabiduría Animal Store (Netlify + Next.js)

1) Sube este código a **GitHub** (repo `sabiduria-animal-store`).  
2) En **Netlify → Import from Git**, conecta ese repo.  
3) En **Environment variables** agrega:
```
NEXT_PUBLIC_AFFILIATE_TAG=tu-tag-21
AMAZON_PARTNER_TAG=tu-tag-21
AMAZON_ACCESS_KEY_ID=...
AMAZON_SECRET_ACCESS_KEY=...
AMAZON_MARKETPLACE=www.amazon.es
AMAZON_API_HOST=webservices.amazon.es
AMAZON_REGION=eu-west-1
NODE_VERSION=20
```
4) Deploy y listo. En la web, busca productos, haz clic y verifica que la URL lleve `?tag=tu-tag-21`.
