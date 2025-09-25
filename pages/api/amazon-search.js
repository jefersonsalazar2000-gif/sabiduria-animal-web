import aws4 from 'aws4';
import fetch from 'node-fetch';
const ACCESS_KEY=process.env.AMAZON_ACCESS_KEY_ID;const SECRET_KEY=process.env.AMAZON_SECRET_ACCESS_KEY;const PARTNER_TAG=process.env.AMAZON_PARTNER_TAG;const MARKETPLACE=process.env.AMAZON_MARKETPLACE||'www.amazon.es';const HOST=process.env.AMAZON_API_HOST||'webservices.amazon.es';const PATH='/paapi5/searchitems';const REGION=process.env.AMAZON_REGION||'eu-west-1';
export default async function handler(req,res){const q=(req.query.q||'').toString().trim();if(!q||q.length<2)return res.status(200).json({items:[]});if(!ACCESS_KEY||!SECRET_KEY||!PARTNER_TAG){return res.status(500).json({error:'Faltan variables de entorno de Amazon PA-API'})}
const body=JSON.stringify({Keywords:q,PartnerTag:PARTNER_TAG,PartnerType:'Associates',Marketplace:MARKETPLACE,Resources:['Images.Primary.Large','ItemInfo.Title','Offers.Listings.Price']});
const opts={host:HOST,path:PATH,service:'ProductAdvertisingAPI',region:REGION,method:'POST',headers:{'Content-Type':'application/json; charset=UTF-8','X-Amz-Target':'com.amazon.paapi5.v1.ProductAdvertisingAPIv1.SearchItems'},body};
const signed=aws4.sign(opts,{accessKeyId:ACCESS_KEY,secretAccessKey:SECRET_KEY});
const r=await fetch(`https://${HOST}${PATH}`,{method:'POST',headers:signed.headers,body});
const json=await r.json();
const items=(json?.SearchResult?.Items||[]).map(it=>({title:it?.ItemInfo?.Title?.DisplayValue,image:it?.Images?.Primary?.Large?.URL,price:it?.Offers?.Listings?.[0]?.Price?.Amount,url:it?.DetailPageURL,asin:it?.ASIN}));
res.status(200).json({items})}
